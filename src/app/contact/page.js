"use client";

import { useState } from "react";
import { Phone, Mail, Clock, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' or 'error'
  const [statusMessage, setStatusMessage] = useState("");

  const services = [
    "Trademark Registration",
    "Hallmark Support",
    "FSSAI Registration / License",
    "LMPC Registration",
    "WLMPC Support",
    "Halal Certificate Support",
    "Website Development",
    "Mobile Application Development",
    "Meta Ads Management",
    "Google Ads Management",
    "AI Calling Agent Solutions"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    setStatusMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setStatusMessage("Thank you! Your enquiry has been received successfully. Our vertical lead will get in touch with you shortly.");
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          companyName: "",
          service: "",
          message: "",
        });
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Something went wrong. Please try again or call us directly.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      setStatusMessage("Failed to submit enquiry. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full pt-20 overflow-hidden">
      
      {/* Header */}
      <section className="bg-gradient-navy text-white py-16 md:py-24 relative overflow-hidden">
        <div className="glow-spot top-1/4 left-1/4"></div>
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">Connect with Us</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-2 font-heading">Contact Us</h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Have questions about trademarks, FSSAI, or digital software scaling? Reach out to our lead consultants.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 flex flex-col space-y-6"
            >
              <div>
                <span className="text-xs font-bold text-primary-navy uppercase tracking-wider">Contact Info</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading mt-1">Get in Touch</h2>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  We respond to all online enquiries within 24 business hours. Use our official contact points below for urgent queries.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 flex items-start space-x-4">
                <div className="p-3 bg-primary-navy text-accent-gold rounded-xl">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-slate-800 font-bold text-sm">Direct Phone Hotline</h4>
                  <a href="tel:+919821712315" className="text-base font-extrabold text-primary-navy hover:text-accent-gold-dark mt-1 block">
                    +91 9821712315
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1">Mon - Sat: 9:30 AM to 6:30 PM IST</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 flex items-start space-x-4">
                <div className="p-3 bg-primary-navy text-accent-gold rounded-xl">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-slate-800 font-bold text-sm">Email Inquiries</h4>
                  <a href="mailto:keylinedigitalconultant@gmail.com" className="text-sm font-extrabold text-primary-navy hover:text-accent-gold-dark mt-1 block">
                    keylinedigitalconultant@gmail.com
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1">Submit attachments and credentials anytime.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 flex items-start space-x-4">
                <div className="p-3 bg-primary-navy text-accent-gold rounded-xl">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-slate-800 font-bold text-sm">Corporate Office Hours</h4>
                  <p className="text-sm text-slate-600 mt-1 font-medium">9:30 AM - 6:30 PM (Sunday Closed)</p>
                  <p className="text-[10px] text-slate-400 mt-1">Closed on National Government Holidays.</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <div className="bg-slate-50 border border-slate-200/80 shadow-xl rounded-3xl p-8">
                <h3 className="text-xl font-bold text-primary-navy font-heading mb-6 border-b border-slate-200/60 pb-3">
                  Business Enquiry Form
                </h3>

                {status && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 rounded-xl flex items-start space-x-3 mb-6 ${
                      status === "success" 
                        ? "bg-green-50 border border-green-200 text-green-800" 
                        : "bg-red-50 border border-red-200 text-red-800"
                    }`}
                  >
                    {status === "success" ? (
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <p className="text-xs font-semibold leading-normal">{statusMessage}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-primary-navy focus:ring-1 focus:ring-primary-navy"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 9876543210"
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-primary-navy focus:ring-1 focus:ring-primary-navy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-primary-navy focus:ring-1 focus:ring-primary-navy"
                      />
                    </div>
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Veneasy Tech Pvt Ltd"
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-primary-navy focus:ring-1 focus:ring-primary-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="service"
                      id="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-primary-navy focus:ring-1 focus:ring-primary-navy appearance-none"
                    >
                      <option value="">-- Choose a Service  --</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Message / Requirements <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please details your project parameters or compliance licensing requirements here..."
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-primary-navy focus:ring-1 focus:ring-primary-navy"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center py-3.5 rounded-full text-xs font-bold bg-primary-navy text-white hover:bg-accent-gold hover:text-primary-navy disabled:bg-slate-400 disabled:text-slate-200 transition-all duration-300 shadow-md cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin mr-2 h-4 w-4" />
                          Submitting Enquiry...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
