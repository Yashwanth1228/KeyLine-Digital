"use client";

import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <div className="relative w-full pt-20 overflow-hidden">
      
      {/* Header */}
      <section className="bg-gradient-navy text-white py-12 md:py-16 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">Legal Document</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-2 font-heading">Privacy Policy</h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2">
            Last Updated: June 22, 2026
          </p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white text-slate-800 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-xs sm:text-sm leading-relaxed"
        >
          <h2 className="text-base sm:text-lg font-bold text-primary-navy font-heading border-b pb-2">
            1. Introduction
          </h2>
          <p>
            Welcome to the official website of <strong>Keyline Digital Consultant</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), a business unit of <strong>Veneasy Tech Private Limited</strong>. We respect your privacy and are committed to protecting the personally identifiable information (&ldquo;Personal Data&rdquo;) you share with us through our web platform.
          </p>
          <p>
            This Privacy Policy explains how we collect, store, process, and safeguard your information when you visit our website, use our contact/enquiry forms, or purchase our corporate compliance and IT digital services.
          </p>

          <h2 className="text-base sm:text-lg font-bold text-primary-navy font-heading border-b pb-2 pt-4">
            2. Information We Collect
          </h2>
          <p>
            We collect information that you voluntarily provide to us when submitting business enquiries. This includes:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Personal Identifiers</strong>: Full Name, Email Address, and Phone Number.</li>
            <li><strong>Business Identifiers</strong>: Company Name and requested Service Vertical (Tech/Compliance).</li>
            <li><strong>Custom Input</strong>: Messages and specifications details provided in our enquiry forms.</li>
          </ul>

          <h2 className="text-base sm:text-lg font-bold text-primary-navy font-heading border-b pb-2 pt-4">
            3. How We Use Your Information
          </h2>
          <p>
            We use the collected information for specific, legitimate business purposes:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>To classify and route your enquiry to the appropriate vertical team (Tech Lead or Compliance Lead).</li>
            <li>To communicate with you regarding your service requirements, documents assessment, and pricing layouts.</li>
            <li>To comply with regulatory laws and legal metrology standards in India.</li>
            <li>To secure database records of client communications.</li>
          </ul>

          <h2 className="text-base sm:text-lg font-bold text-primary-navy font-heading border-b pb-2 pt-4">
            4. Data Retention & Storage
          </h2>
          <p>
            Enquiry data is securely recorded inside our MongoDB database. We retain personal identifiers only as long as necessary to fulfill business transactions and satisfy any legal or tax reporting requirements. We do not sell, rent, or lease your personal information to third-party marketing brokers.
          </p>

          <h2 className="text-base sm:text-lg font-bold text-primary-navy font-heading border-b pb-2 pt-4">
            5. Email Notifications & Security.
          </h2>
          <p>
            When you submit a contact form, we route immediate notifications to <code>keylinedigitalconultant@gmail.com</code> using secure Nodemailer protocols. Although we implement industry-standard security measures, no electronic transmission over the internet can be guaranteed as 100% secure.
          </p>

          <h2 className="text-base sm:text-lg font-bold text-primary-navy font-heading border-b pb-2 pt-4">
            6. Contact Us
          </h2>
          <p>
            For questions regarding this privacy policy or our data management procedures, please contact us:
          </p>
          <p className="font-semibold text-primary-navy mt-2">
            Keyline Digital Consultant (A unit of Veneasy Tech Private Limited)<br />
            Phone: +91 9821712315<br />
            Email: keylinedigitalconultant@gmail.com
          </p>
        </motion.div>
      </section>

    </div>
  );
}
