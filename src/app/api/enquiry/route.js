import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Enquiry from '@/models/Enquiry';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, companyName, service, message } = body;

    // Validate inputs
    if (!fullName || !phone || !email || !service || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Determine Vertical and Tag
    const techServices = [
      'Website Development',
      'Mobile Application Development',
      'Meta Ads Management',
      'Google Ads Management',
      'AI Calling Agent Solutions'
    ];

    const complianceServices = [
      'Trademark Registration',
      'Hallmark Support',
      'FSSAI Registration',
      'FSSAI Registration / License',
      'LMPC Registration',
      'WLMPC Support',
      'Halal Certificate Support'
    ];

    let vertical = '';
    let subject = '';

    const lowerService = service.toLowerCase();
    const isTech = techServices.some(ts => lowerService.includes(ts.toLowerCase()) || lowerService.includes('ads') || lowerService.includes('calling') || lowerService.includes('mobile') || lowerService.includes('web'));
    
    if (isTech) {
      vertical = 'Tech Vertical';
      subject = `[Tech Lead] New Project Enquiry`;
    } else {
      vertical = 'Compliance Vertical';
      subject = `[Compliance Lead] New Registration Enquiry`;
    }

    // 1. Try to save to MongoDB
    let dbSaved = false;
    try {
      const conn = await dbConnect();
      if (conn) {
        await Enquiry.create({
          fullName,
          phone,
          email,
          companyName: companyName || '',
          service,
          message,
          vertical
        });
        dbSaved = true;
      } else {
        console.warn('Skipping database save: No MongoDB connection established.');
      }
    } catch (dbErr) {
      console.error('Database save failed:', dbErr);
      // We don't crash, we'll try to send email and notify the user about db save failure
    }

    // 2. Setup Nodemailer
    let emailSent = false;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT || 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: smtpPort == 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 10px; padding: 20px;">
          <h2 style="color: #0F2C59; border-bottom: 2px solid #0F2C59; padding-bottom: 10px;">New Enquiry - ${vertical}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #f0f0f0; width: 35%;">Full Name:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f0f0f0;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Phone Number:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f0f0f0;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Email Address:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f0f0f0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Company Name:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f0f0f0;">${companyName || 'Not Specified'}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Service Required:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f0f0f0;"><span style="background-color: #f3f4f6; padding: 4px 8px; border-radius: 4px; font-size: 0.9em; font-weight: bold; color: #1f2937;">${service}</span></td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Vertical:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f0f0f0;"><span style="background-color: ${vertical === 'Tech Vertical' ? '#dbeafe' : '#fef3c7'}; color: ${vertical === 'Tech Vertical' ? '#1e40af' : '#92400e'}; padding: 4px 8px; border-radius: 4px; font-size: 0.9em; font-weight: bold;">${vertical}</span></td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 15px; background-color: #f9fafb; border-left: 4px solid #0F2C59; border-radius: 4px;">
            <p style="margin: 0; font-weight: bold; color: #374151; margin-bottom: 5px;">Message:</p>
            <p style="margin: 0; color: #4b5563; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="font-size: 0.8em; color: #9ca3af; margin-top: 25px; border-top: 1px solid #e0e0e0; padding-top: 10px; text-align: center;">
            This email was automatically generated by Keyline Digital website portal.
          </p>
        </div>
      `;

      await transporter.sendMail({
        from: `"${vertical} Lead" <${smtpUser}>`,
        to: 'keylinedigitalconultant@gmail.com',
        subject: subject,
        html: emailHtml,
      });
      emailSent = true;
    } else {
      console.warn('Skipping email send: SMTP environment variables are missing.');
    }

    return NextResponse.json({
      success: true,
      message: 'Enquiry processed successfully',
      dbSaved,
      emailSent,
      vertical
    });

  } catch (error) {
    console.error('Enquiry API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}
