"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const itServices = [
    {
      name: "Website Development",
      href: "/services/global-it#website-development",
    },
    {
      name: "Mobile Application Development",
      href: "/services/global-it#mobile-development",
    },
    { name: "Google Ads Management", href: "/services/global-it#google-ads" },
    { name: "Meta Ads Management", href: "/services/global-it#meta-ads" },
    {
      name: "AI Calling Agent Solutions",
      href: "/services/global-it#ai-calling",
    },
  ];

  const complianceServices = [
    {
      name: "Trademark Registration",
      href: "/services/india-compliance#trademark",
    },
    { name: "Hallmark Support", href: "/services/india-compliance#hallmark" },
    { name: "FSSAI Registration", href: "/services/india-compliance#fssai" },
    { name: "LMPC Registration", href: "/services/india-compliance#lmpc" },
    { name: "WLMPC Support", href: "/services/india-compliance#wlmpc" },
    {
      name: "Halal Certificate Support",
      href: "/services/india-compliance#halal",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-primary-navy text-slate-300 border-t border-slate-800/80 font-sans"
    >
      {/* Top Banner / Contact bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-800/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
            <div className="p-3 rounded-full bg-slate-800/60 text-accent-gold">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                Call Us Today
              </p>
              <a
                href="tel:+919821712315"
                className="text-white hover:text-accent-gold text-base font-bold transition-colors"
              >
                +91 9821712315
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
            <div className="p-3 rounded-full bg-slate-800/60 text-accent-gold">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                Email Inquiry
              </p>
              <a
                href="mailto:keylinedigitalconultant@gmail.com"
                className="text-white hover:text-accent-gold text-base font-bold transition-colors"
              >
                keylinedigitalconultant@gmail.com
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
            <div className="p-3 rounded-full bg-slate-800/60 text-accent-gold">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                Business Hours
              </p>
              <p className="text-white text-base font-bold">
                Mon - Sat: 9:30 AM - 6:30 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-accent-gold bg-white">
                <Image
                  src="/logo.jpg"
                  alt="Keyline Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-heading font-extrabold text-lg leading-tight tracking-wide">
                  KEYLINE DIGITAL
                </span>
                <span className="text-[10px] text-slate-400 tracking-widest uppercase">
                  CONSULTANT
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              A proud unit of <strong>Veneasy Tech Private Limited</strong>. We
              bridges the gap between compliance regulations and modern digital
              success, providing start-to-finish business incorporation and tech
              scaling under one roof.
            </p>
            <div className="flex space-x-4 pt-2">
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.facebook.com/profile.php?id=61572356774459"
                aria-label="Facebook"
                className="p-2 rounded-full bg-slate-800 hover:bg-accent-gold hover:text-primary-navy transition-all duration-300 flex items-center justify-center"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.1-1.3 1.3-1.3H15V1h-2.4C10.2 1 9 2.2 9 4.8V8z" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                aria-label="Twitter (X)"
                className="p-2 rounded-full bg-slate-800 hover:bg-accent-gold hover:text-primary-navy transition-all duration-300 flex items-center justify-center"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.2 2H21l-6.2 7.1L22 22h-5.6l-4.4-5.8L7 22H4.2l6.6-7.6L4 2h5.8l4 5.3L18.2 2zm-2.4 17.5h1.5L8.5 4.5H6.9l8.9 15z" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                aria-label="LinkedIn"
                className="p-2 rounded-full bg-slate-800 hover:bg-accent-gold hover:text-primary-navy transition-all duration-300 flex items-center justify-center"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8h2.8v-4.87c0-.26.05-.52.12-.7a.78.78 0 0 1 .73-.5c.53 0 .7.4.7.97v5.1h2.8M6.5 8.44a1.66 1.66 0 1 0 0-3.3 1.66 0 0 0 0 3.3M8 18.5v-8H5v8h3z" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/keyline_digital?igsh=MWJ4OHZqYTJqOGc3cA=="
                aria-label="Instagram"
                className="p-2 rounded-full bg-slate-800 hover:bg-accent-gold hover:text-primary-navy transition-all duration-300 flex items-center justify-center"
              >
                <svg
                  className="h-4 w-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </motion.a>
            </div>
          </div>

          {/* Column 2: Global IT Services */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
              <Cpu className="h-4 w-4 text-accent-gold" />
              <h3 className="text-white text-sm font-bold uppercase tracking-wider">
                Global IT Services
              </h3>
            </div>
            <ul className="space-y-2.5">
              {itServices.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-400 hover:text-accent-gold transition-colors inline-flex items-center group"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 mr-1 text-slate-600 group-hover:text-accent-gold transition-colors" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: India Compliance Services */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
              <ShieldCheck className="h-4 w-4 text-accent-gold" />
              <h3 className="text-white text-sm font-bold uppercase tracking-wider">
                India Compliance
              </h3>
            </div>
            <ul className="space-y-2.5">
              {complianceServices.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-400 hover:text-accent-gold transition-colors inline-flex items-center group"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 mr-1 text-slate-600 group-hover:text-accent-gold transition-colors" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-accent-gold transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-slate-950 py-6 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {currentYear} Keyline Digital Consultant. All rights reserved.
          </p>
          <p className="text-[10px] text-slate-600">
            Unit of Veneasy Tech Private Limited. Regd Office: India.
          </p>
          <div className="flex space-x-4">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span>•</span>
            <Link
              href="/contact"
              className="hover:text-white transition-colors"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
