"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'it' or 'compliance'
  const pathname = usePathname();
  const menuRef = useRef(null);
  const drawerRef = useRef(null);

  // Close menus on path changes
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Handle scroll class addition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close dropdowns if click is outside nav
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
      // Close mobile menu if click is outside mobile drawer (and not on menu trigger button)
      if (isOpen && drawerRef.current && !drawerRef.current.contains(event.target) && !event.target.closest(".menu-trigger-btn")) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const toggleMobileMenu = () => setIsOpen(!isOpen);

  const handleDropdownToggle = (type) => {
    if (activeDropdown === type) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(type);
    }
  };

  const itServices = [
    { name: "Website Development", href: "/services/global-it#website-development" },
    { name: "Mobile Application Development", href: "/services/global-it#mobile-development" },
    { name: "Google Ads Management", href: "/services/global-it#google-ads" },
    { name: "Meta Ads Management", href: "/services/global-it#meta-ads" },
    { name: "AI Calling Agent Solutions", href: "/services/global-it#ai-calling" },
  ];

  const complianceServices = [
    { name: "Trademark Registration", href: "/services/india-compliance#trademark" },
    { name: "Hallmark Support", href: "/services/india-compliance#hallmark" },
    { name: "FSSAI Registration", href: "/services/india-compliance#fssai" },
    { name: "LMPC Registration", href: "/services/india-compliance#lmpc" },
    { name: "WLMPC Support", href: "/services/india-compliance#wlmpc" },
    { name: "Halal Certificate Support", href: "/services/india-compliance#halal" },
  ];

  const isHome = pathname === "/";

  return (
    <>
      <motion.nav
        ref={menuRef}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isHome
            ? scrolled
              ? "bg-primary-navy/95 backdrop-blur-md shadow-lg py-3"
              : "bg-transparent py-5"
            : "bg-primary-navy/95 backdrop-blur-md shadow-lg py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-accent-gold bg-white flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo.jpg"
                  alt="Keyline Digital Consultant Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-heading font-extrabold text-lg leading-tight tracking-wide group-hover:text-accent-gold transition-colors duration-300">
                  KEYLINE DIGITAL
                </span>
                <span className="text-[10px] text-slate-300 font-medium tracking-widest leading-none">
                  A unit of Veneasy Tech
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1">
              <Link
                href="/"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${
                  pathname === "/" ? "text-accent-gold" : "text-white hover:text-accent-gold"
                }`}
              >
                Home
              </Link>

              {/* Global IT Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("it")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href="/services/global-it"
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 text-white hover:text-accent-gold focus:outline-none ${
                    pathname.startsWith("/services/global-it") ? "text-accent-gold" : ""
                  }`}
                >
                  Global IT Services
                  <ChevronDown className={`ml-1 h-4 w-4 transform transition-transform duration-200 ${activeDropdown === "it" ? "rotate-180" : ""}`} />
                </Link>

                <AnimatePresence>
                  {activeDropdown === "it" && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-0 mt-2 w-64 rounded-xl shadow-xl bg-white border border-slate-100 ring-1 ring-black/5 overflow-hidden origin-top-left"
                    >
                      <div className="bg-primary-navy px-4 py-3 flex items-center space-x-2 text-white">
                        <Cpu className="h-4 w-4 text-accent-gold animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider">IT & Digital Growth</span>
                      </div>
                      <div className="py-1">
                        {itServices.map((service, index) => (
                          <Link
                            key={index}
                            href={service.href}
                            className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-navy font-medium transition-colors"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* India Compliance Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("compliance")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href="/services/india-compliance"
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 text-white hover:text-accent-gold focus:outline-none ${
                    pathname.startsWith("/services/india-compliance") ? "text-accent-gold" : ""
                  }`}
                >
                  India Compliance Services
                  <ChevronDown className={`ml-1 h-4 w-4 transform transition-transform duration-200 ${activeDropdown === "compliance" ? "rotate-180" : ""}`} />
                </Link>

                <AnimatePresence>
                  {activeDropdown === "compliance" && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-0 mt-2 w-72 rounded-xl shadow-xl bg-white border border-slate-100 ring-1 ring-black/5 overflow-hidden origin-top-left"
                    >
                      <div className="bg-primary-navy px-4 py-3 flex items-center space-x-2 text-white">
                        <ShieldCheck className="h-4 w-4 text-accent-gold" />
                        <span className="text-xs font-bold uppercase tracking-wider">Government Compliance</span>
                      </div>
                      <div className="py-1">
                        {complianceServices.map((service, index) => (
                          <Link
                            key={index}
                            href={service.href}
                            className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-navy font-medium transition-colors"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/about"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${
                  pathname === "/about" ? "text-accent-gold" : "text-white hover:text-accent-gold"
                }`}
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${
                  pathname === "/contact" ? "text-accent-gold" : "text-white hover:text-accent-gold"
                }`}
              >
                Contact Us
              </Link>
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <Link
                  href="/contact?consultation=true"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-bold bg-accent-gold text-primary-navy shadow-md hover:bg-white hover:text-primary-navy transition-all duration-300"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMobileMenu}
                type="button"
                className="menu-trigger-btn inline-flex items-center justify-center p-2 rounded-lg text-white hover:text-accent-gold hover:bg-primary-navy-light focus:outline-none transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay - Rendered outside the transform hierarchy */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer - Rendered outside the transform hierarchy */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0.05, duration: 0.4 }}
            className="lg:hidden fixed top-0 right-0 h-full w-4/5 max-w-sm bg-primary-navy z-50 shadow-2xl p-6 flex flex-col"
          >
            <div className="flex items-center justify-between pb-6 border-b border-slate-700/50">
              <div className="flex items-center space-x-2">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-accent-gold bg-white">
                  <Image src="/logo.jpg" alt="Keyline Logo" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-heading font-bold text-sm tracking-wide">KEYLINE DIGITAL</span>
                  <span className="text-[9px] text-slate-300">Veneasy Tech Unit</span>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMobileMenu}
                className="p-1 rounded-full bg-slate-800 text-white hover:text-accent-gold focus:outline-none"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            <div className="mt-6 flex flex-col space-y-4 overflow-y-auto max-h-[calc(100vh-180px)] pr-2">
              <Link
                href="/"
                onClick={toggleMobileMenu}
                className={`text-base font-bold py-2 ${pathname === "/" ? "text-accent-gold" : "text-white"}`}
              >
                Home
              </Link>

              {/* IT Dropdown Mobile */}
              <div className="border-t border-slate-800/60 pt-2">
                <div className="flex items-center justify-between w-full py-2">
                  <Link
                    href="/services/global-it"
                    onClick={toggleMobileMenu}
                    className={`text-base font-bold ${pathname.startsWith("/services/global-it") ? "text-accent-gold" : "text-white"}`}
                  >
                    Global IT Services
                  </Link>
                  <button
                    onClick={() => handleDropdownToggle("it")}
                    className="p-2 text-white hover:text-accent-gold focus:outline-none"
                    aria-label="Toggle Global IT Services Dropdown"
                  >
                    <ChevronDown className={`h-4 w-4 transform transition-transform duration-200 ${activeDropdown === "it" ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: activeDropdown === "it" ? "auto" : 0, opacity: activeDropdown === "it" ? 1 : 0 }}
                  className="pl-4 space-y-2 border-l border-slate-700/50 overflow-hidden"
                >
                  {itServices.map((service, index) => (
                    <Link
                      key={index}
                      href={service.href}
                      onClick={toggleMobileMenu}
                      className="block text-sm text-slate-300 hover:text-accent-gold py-1.5"
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              </div>

              {/* Compliance Dropdown Mobile */}
              <div className="border-t border-slate-800/60 pt-2">
                <div className="flex items-center justify-between w-full py-2">
                  <Link
                    href="/services/india-compliance"
                    onClick={toggleMobileMenu}
                    className={`text-base font-bold ${pathname.startsWith("/services/india-compliance") ? "text-accent-gold" : "text-white"}`}
                  >
                    India Compliance Services
                  </Link>
                  <button
                    onClick={() => handleDropdownToggle("compliance")}
                    className="p-2 text-white hover:text-accent-gold focus:outline-none"
                    aria-label="Toggle India Compliance Services Dropdown"
                  >
                    <ChevronDown className={`h-4 w-4 transform transition-transform duration-200 ${activeDropdown === "compliance" ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: activeDropdown === "compliance" ? "auto" : 0, opacity: activeDropdown === "compliance" ? 1 : 0 }}
                  className="pl-4 space-y-2 border-l border-slate-700/50 overflow-hidden"
                >
                  {complianceServices.map((service, index) => (
                    <Link
                      key={index}
                      href={service.href}
                      onClick={toggleMobileMenu}
                      className="block text-sm text-slate-300 hover:text-accent-gold py-1.5"
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              </div>

              <Link
                href="/about"
                onClick={toggleMobileMenu}
                className={`text-base font-bold border-t border-slate-800/60 pt-4 py-2 ${pathname === "/about" ? "text-accent-gold" : "text-white"}`}
              >
                About Us
              </Link>

              <Link
                href="/contact"
                onClick={toggleMobileMenu}
                className={`text-base font-bold border-t border-slate-800/60 pt-4 py-2 ${pathname === "/contact" ? "text-accent-gold" : "text-white"}`}
              >
                Contact Us
              </Link>

              <div className="pt-6 border-t border-slate-800/60 mt-auto">
                <Link
                  href="/contact?consultation=true"
                  onClick={toggleMobileMenu}
                  className="flex items-center justify-center w-full py-3 rounded-full text-sm font-bold bg-accent-gold text-primary-navy shadow-md hover:bg-white transition-all duration-300"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
