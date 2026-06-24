"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  ArrowRight, ShieldCheck, Cpu, Check, Award, Zap, FileText, Sparkles, MessageSquare, ChevronRight
} from "lucide-react";

export default function Home() {
  const stats = [
    { value: "10+", label: "Services Offered" },
    { value: "500+", label: "Happy Clients" },
    { value: "99%", label: "Approval Rate" },
    { value: "24/7", label: "Client Assistance" },
  ];

  const valueProps = [
    {
      icon: <Award className="h-6 w-6 text-accent-gold" />,
      title: "Dual Vertical Expertise",
      description: "Unlike traditional agencies, we handle both regulatory government compliance and modern digital scale-up strategies side-by-side."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-accent-gold" />,
      title: "One-Stop Solution",
      description: "From registering your trademark and securing FSSAI licenses to building your website and launching ad campaigns, we manage it all."
    },
    {
      icon: <FileText className="h-6 w-6 text-accent-gold" />,
      title: "Practical Documentation Support",
      description: "We don't leave you with confusing forms. Our team handles the preparation, filing, and ongoing coordination directly."
    },
    {
      icon: <Zap className="h-6 w-6 text-accent-gold" />,
      title: "Startup-Friendly Approach",
      description: "We offer tailored packages, clear transparent pricing, and direct consultation for growing brands and founders."
    }
  ];

  const steps = [
    {
      num: "01",
      title: "Requirement Discussion",
      desc: "We align on your specific business goals, whether it is compliance filing or custom digital build specifications."
    },
    {
      num: "02",
      title: "Document & Service Assessment",
      desc: "Our specialists review your documents or technical parameters to avoid any potential rejection or coding issues."
    },
    {
      num: "03",
      title: "Execution & Coordination",
      desc: "We execute the filings or develop the applications, keeping you informed at every milestone of the workflow."
    },
    {
      num: "04",
      title: "Ongoing Assistance",
      desc: "We provide post-service support, annual compliance tracking, ad optimization, and technical maintenance."
    }
  ];

  const itServicesList = [
    { name: "Website Development", desc: "Premium Next.js/React business sites & e-commerce applications built for performance." },
    { name: "Mobile Application Development", desc: "Native & cross-platform iOS/Android apps with sleek, responsive designs." },
    { name: "Google Ads Management", desc: "High-intent search & display campaigns that maximize return on ad spend (ROAS)." },
    { name: "Meta Ads Management", desc: "Vibrant social media conversion campaigns targeting Instagram & Facebook leads." },
    { name: "AI Calling Agent Solutions", desc: "Deploy smart, conversational voice agents to automate outbound calls & inquiries." }
  ];

  const complianceServicesList = [
    { name: "Trademark Registration", desc: "Secure your brand name, logo, and slogan legally with official government registry." },
    { name: "Hallmark Support", desc: "Acquire mandatory BIS Hallmark registration for gold and silver jewellery traders." },
    { name: "FSSAI Registration / License", desc: "Obtain mandatory food safety registrations and state/central licenses for food businesses." },
    { name: "LMPC Registration", desc: "Legal Metrology Packaged Commodities registration for importers and packers." },
    { name: "WLMPC Support", desc: "Detailed advisory and submission support for weight and measurement certifications." },
    { name: "Halal Certificate Support", desc: "Assistance in securing globally-recognized Halal certifications for consumer goods." }
  ];

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 35 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-navy text-white overflow-hidden">
        {/* Glow Spots */}
        <div className="glow-spot top-1/4 left-1/4"></div>
        <div className="glow-spot-gold bottom-10 right-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left"
            >
              <motion.div 
                variants={fadeInUp}
                className="inline-flex items-center self-center lg:self-start px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-bold text-accent-gold space-x-2"
              >
                <Sparkles className="h-4 w-4 animate-spin-slow" />
                <span>One-Stop Growth & Compliance Partner</span>
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-white font-heading"
              >
                Grow Your Business with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-yellow-400">
                  Compliance & Digital
                </span> <br />
                Solutions Under One Roof
              </motion.h1>
              
              <motion.p 
                variants={fadeInUp}
                className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                Keyline Digital Consultant (A unit of Veneasy Tech Private Limited) coordinates government compliance and modern digital IT growth strategies for startups, manufacturers, and importers.
              </motion.p>
              
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
              >
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-bold bg-accent-gold text-primary-navy shadow-lg hover:bg-white hover:text-primary-navy transition-all duration-300"
                  >
                    Get Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    href="#services-section"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-bold bg-slate-800/80 text-white border border-slate-700 hover:bg-slate-700 transition-all duration-300"
                  >
                    Explore Services
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Visual Logo Emblem */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
                <div className="absolute inset-0 bg-accent-gold/10 rounded-full blur-3xl animate-pulse"></div>
                {/* Rotating ring */}
                <div className="absolute inset-0 border border-dashed border-slate-700 rounded-full animate-spin-slow"></div>
                {/* Core logo box */}
                <motion.div 
                  whileHover={{ rotate: 3, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-accent-gold shadow-2xl bg-white flex items-center justify-center cursor-pointer"
                >
                  <Image
                    src="/logo.jpg"
                    alt="Keyline Corporate Logo"
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Stats Divider */}
      <section className="bg-slate-50 border-y border-slate-200/60 py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-primary-navy font-heading">{stat.value}</p>
                <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About Preview Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual element */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              <div className="relative h-[350px] sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl bg-slate-100 border border-slate-200">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-navy/80 to-transparent z-10"></div>
                <Image
                  src="/logo.jpg"
                  alt="Keyline Corporate Office"
                  fill
                  className="object-contain p-8 bg-slate-900"
                />
                <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-md">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark">Parent Entity</p>
                  <p className="text-base font-bold text-primary-navy mt-1">A unit of Veneasy Tech Private Limited</p>
                  <p className="text-xs text-slate-500 mt-1">Providing legal & tech scalability globally.</p>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-7 flex flex-col space-y-6"
            >
              <div className="inline-flex items-center self-start px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-primary-navy">
                ABOUT KEYLINE DIGITAL
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-navy font-heading">
                Simplifying Growth & Compliance for Modern Businesses
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Keyline Digital Consultant is a premier multi-service corporate consulting unit of <strong>Veneasy Tech Private Limited</strong>. We recognize that launching and expanding a business involves two major hurdles: adhering to complex local government compliance laws, and building digital capabilities to gain customers. 
              </p>
              <p className="text-slate-600 leading-relaxed">
                We bring both verticals under one roof. Our specialists take care of your Trademark registration, FSSAI licenses, and Hallmark support while our technology team designs custom business software, mobile applications, and optimizes social media ad campaigns.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3">
                  <div className="p-1 rounded-full bg-green-100 text-green-600 mt-1">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-navy text-sm">Regulatory Registration</h4>
                    <p className="text-xs text-slate-500">Fast trademark & FSSAI submissions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-1 rounded-full bg-green-100 text-green-600 mt-1">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-navy text-sm">High-Tech IT Scale-up</h4>
                    <p className="text-xs text-slate-500">Robust apps, AI calling, and performance ads.</p>
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center text-primary-navy hover:text-accent-gold-dark font-bold transition-colors group"
                >
                  Learn More About Us
                  <ChevronRight className="ml-1 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* 3. Dual Expertise Section */}
      <section className="py-20 md:py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="glow-spot top-10 right-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">Synergized Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-heading">
              Our Dual Pillars of Business Excellence
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
              We empower startups, manufacturers, and importers by tackling their compliance challenges while concurrently accelerating their digital market presence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* IT Pillar */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -8, scale: 1.01, borderColor: "rgba(0, 98, 255, 0.4)" }}
              className="glass-card-dark rounded-3xl p-8 transition-all duration-300 group flex flex-col justify-between cursor-pointer shadow-lg"
            >
              <div>
                <div className="h-12 w-12 rounded-2xl bg-tech-blue/10 flex items-center justify-center text-tech-blue mb-6 group-hover:bg-tech-blue group-hover:text-white transition-colors duration-300">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-heading">Global IT & Digital Growth</h3>
                <p className="text-slate-400 mt-3 text-sm leading-relaxed">
                  Powering your branding, customer acquisition, and software workflows. We specialize in performance marketing, AI integration, and robust app platforms designed to conversion.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full font-bold">Web / Mobile Apps</span>
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full font-bold">Google & Meta Ads</span>
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full font-bold">AI Voice Calling Agents</span>
                </div>
              </div>
              <div className="mt-8 border-t border-slate-800 pt-6">
                <Link
                  href="/services/global-it"
                  className="inline-flex items-center text-sm font-bold text-tech-blue group-hover:text-white hover:underline transition-colors"
                >
                  Explore IT Vertical
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Compliance Pillar */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -8, scale: 1.01, borderColor: "rgba(241, 181, 28, 0.4)" }}
              className="glass-card-dark rounded-3xl p-8 transition-all duration-300 group flex flex-col justify-between cursor-pointer shadow-lg"
            >
              <div>
                <div className="h-12 w-12 rounded-2xl bg-accent-gold/10 flex items-center justify-center text-accent-gold mb-6 group-hover:bg-accent-gold group-hover:text-primary-navy transition-colors duration-300">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-heading">India Compliance Services</h3>
                <p className="text-slate-400 mt-3 text-sm leading-relaxed">
                  Safeguarding your corporate licensing, product safety registrations, and trademark parameters. We ensure your documentation is practically complete to keep your legal risk zero.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full font-bold">Trademark & BIS Hallmark</span>
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full font-bold">FSSAI License Support</span>
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full font-bold">LMPC / WLMPC Filings</span>
                </div>
              </div>
              <div className="mt-8 border-t border-slate-800 pt-6">
                <Link
                  href="/services/india-compliance"
                  className="inline-flex items-center text-sm font-bold text-accent-gold group-hover:text-white hover:underline transition-colors"
                >
                  Explore Compliance Vertical
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services-section" className="py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-primary-navy">Our Services</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-heading text-primary-navy">
              Comprehensive Growth & Regulatory Support
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
              Explore our core tech solutions and compliance registration services tailored to startups, packers, food vendors, jewelers, and importers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* IT Column Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md"
            >
              <h3 className="text-xl font-bold text-primary-navy border-b border-slate-100 pb-4 mb-6 flex items-center">
                <Cpu className="h-5 w-5 mr-2 text-tech-blue" />
                Global IT Services
              </h3>
              <div className="space-y-6">
                {itServicesList.map((service, i) => (
                  <div key={i} className="group relative pl-4 border-l-2 border-slate-200 hover:border-tech-blue transition-colors">
                    <h4 className="font-bold text-slate-800 text-sm group-hover:text-tech-blue transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/services/global-it"
                    className="w-full inline-flex items-center justify-center py-2.5 rounded-full text-xs font-bold bg-tech-blue/10 text-tech-blue hover:bg-tech-blue hover:text-white transition-colors duration-300"
                  >
                    View IT Details
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* Compliance Column Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md"
            >
              <h3 className="text-xl font-bold text-primary-navy border-b border-slate-100 pb-4 mb-6 flex items-center">
                <ShieldCheck className="h-5 w-5 mr-2 text-compliance-blue" />
                India Compliance Services
              </h3>
              <div className="space-y-6">
                {complianceServicesList.map((service, i) => (
                  <div key={i} className="group relative pl-4 border-l-2 border-slate-200 hover:border-compliance-blue transition-colors">
                    <h4 className="font-bold text-slate-800 text-sm group-hover:text-compliance-blue transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/services/india-compliance"
                    className="w-full inline-flex items-center justify-center py-2.5 rounded-full text-xs font-bold bg-compliance-blue/10 text-compliance-blue hover:bg-compliance-blue hover:text-white transition-colors duration-300"
                  >
                    View Compliance Details
                  </Link>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="py-20 md:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark">Why Choose Keyline</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-heading text-primary-navy">
              Top Advantages of Partnering With Us
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
              We stand apart as a dedicated growth vehicle that streamlines regulatory barriers while unlocking digital marketing pathways.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0,0,0,0.05)" }}
                className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="p-3 bg-primary-navy rounded-xl inline-block mb-4 text-accent-gold">
                    {prop.icon}
                  </div>
                  <h4 className="text-base font-bold text-primary-navy font-heading mb-2">
                    {prop.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How We Work Section (Process) */}
      <section className="py-20 md:py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-primary-navy">Our Methodology</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-heading text-primary-navy">
              Simple 4-Step Engagement Process
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
              We maintain a transparent, highly coordinated timeline for every compliance filing and software build.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Horizontal line for desktop connecting steps */}
            <div className="hidden lg:block absolute top-[65px] left-1/8 right-1/8 h-0.5 bg-slate-200 z-0"></div>
            
            {steps.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -5 }}
                className="relative z-10 bg-white border border-slate-200/60 p-6 rounded-2xl text-center shadow-sm transition-all"
              >
                <div className="w-14 h-14 rounded-full bg-primary-navy text-accent-gold font-heading font-extrabold text-xl flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-md">
                  {step.num}
                </div>
                <h4 className="text-sm font-bold text-slate-800 mb-2 font-heading">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Banner Section */}
      <section className="py-16 bg-gradient-navy text-white text-center relative overflow-hidden">
        <div className="glow-spot top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center space-y-6"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-heading">
            Need Expert Compliance Support or Digital Scaleup?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Get in touch with our lead advisors to analyze your legal documentation requirements or request a custom software layout blueprint. Absolutely free.
          </p>
          <div className="pt-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact?consultation=true"
                className="inline-flex items-center px-8 py-3.5 rounded-full text-base font-bold bg-accent-gold text-primary-navy shadow-lg hover:bg-white hover:text-primary-navy transition-all duration-300"
              >
                Request Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 8. Contact Preview Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side details */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 flex flex-col space-y-6"
            >
              <div className="inline-flex items-center self-start px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-primary-navy">
                GET IN TOUCH
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-navy font-heading">
                Ready to Accelerate Your Corporate Growth?
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Connect with Keyline Digital Consultant team today. If you are starting a packaging unit, importing commodities, launching an online store, or setting up trademark protections, our team is equipped to support you.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-slate-50 text-accent-gold-dark rounded-xl border border-slate-200/50">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold">Office Hotline</p>
                    <a href="tel:+919821712315" className="text-sm font-bold text-slate-800 hover:text-accent-gold-dark">
                      +91 9821712315
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-slate-50 text-accent-gold-dark rounded-xl border border-slate-200/50">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold">Official Support Email</p>
                    <a href="mailto:keylinedigitalconultant@gmail.com" className="text-sm font-bold text-slate-800 hover:text-accent-gold-dark">
                      keylinedigitalconultant@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side form block card redirect */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 shadow-lg text-center flex flex-col space-y-6">
                <div className="w-16 h-16 bg-accent-gold/10 text-accent-gold rounded-full flex items-center justify-center mx-auto">
                  <FileText className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-primary-navy font-heading">
                  Submit an Online Enquiry
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                  Fill out our detailed enquiry form to route your requirements to the correct vertical lead (Tech or Compliance) instantly.
                </p>
                <div className="pt-2">
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center py-3.5 rounded-full text-sm font-bold bg-primary-navy text-white hover:bg-accent-gold hover:text-primary-navy transition-colors duration-300 shadow-md"
                    >
                      Go to Full Enquiry Form
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
