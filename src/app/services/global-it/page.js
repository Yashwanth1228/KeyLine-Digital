"use client";

import Link from "next/link";
import { Cpu, Globe, Smartphone, BarChart3, Users, Zap, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function GlobalItServices() {
  const targetAudiences = [
    { title: "Startups", desc: "Prototype MVP builds and rapid marketing scale-up templates." },
    { title: "Local Businesses", desc: "Hyperlocal Google search ads and high-converting websites." },
    { title: "E-commerce Brands", desc: "Custom shopping carts, inventory sync, and conversion ads." },
    { title: "Consultants & Agencies", desc: "Custom booking software, automated lead routing, and landing pages." },
    { title: "Import/Export Businesses", desc: "Multilingual sites, overseas ad funnels, and logistics tracking modules." },
    { title: "Manufacturers", desc: "Corporate catalog sites, quotation triggers, and AI outbound followups." },
  ];

  const itServices = [
    {
      id: "website-development",
      title: "Website Development",
      icon: <Globe className="h-6 w-6 text-tech-blue" />,
      tag: "Vite / Next.js / Custom React",
      intro: "Fast-loading, SEO-optimized business websites designed to turn clicks into clients.",
      details: "We build premium web solutions utilizing modern frameworks like Next.js and Tailwind CSS. Every codebase is crafted for zero performance lags, proper semantic structures, and mobile responsiveness. From corporate web portals to complex e-commerce checkouts, we ensure your tech is bulletproof.",
      features: ["Custom UI/UX Prototypes", "Headless CMS Integrations", "Optimized PageSpeed Core Web Vitals", "Embedded Lead Capture Routing"]
    },
    {
      id: "mobile-development",
      title: "Mobile Application Development",
      icon: <Smartphone className="h-6 w-6 text-tech-blue" />,
      tag: "Flutter / React Native / Native iOS & Android",
      intro: "Interactive mobile apps crafted to deliver premium experience on iOS and Android.",
      details: "Our mobile development pipeline covers native-feel applications built with hybrid technologies like React Native and Flutter. We manage the entire lifecycle, from drafting the layout and connecting APIs to deploying files on Google Play and Apple App Stores.",
      features: ["Cross-Platform Codebases", "Push Notification Architecture", "Secure Offline Storage Systems", "App Store Compliance Checklists"]
    },
    {
      id: "google-ads",
      title: "Google Ads Management",
      icon: <BarChart3 className="h-6 w-6 text-tech-blue" />,
      tag: "PPC / Search / Display / Shopping",
      intro: "Capture ready-to-buy traffic by ranking on top of Google search results instantly.",
      details: "We audit and establish highly targeted Search and Performance Max campaigns that focus on client queries with high commercial intent. We build dedicated conversion landing pages to ensure that you do not burn your ad budget on junk keywords.",
      features: ["Negative Keyword Audits", "Competitor Bidding Tactics", "A/B Landing Page Optimizations", "Monthly ROI Reports"]
    },
    {
      id: "meta-ads",
      title: "Meta Ads Management",
      icon: <Users className="h-6 w-6 text-tech-blue" />,
      tag: "Facebook / Instagram Conversion Campaigns",
      intro: "Vibrant visual ads targeted specifically to your ideal customer demographics.",
      details: "We design custom visual funnels on Instagram and Facebook that build brand interest and capture direct enquiries. Our campaigns use demographic filtering, lookalike modeling, and pixel optimization to keep cost-per-lead (CPL) to a minimum.",
      features: ["Creative Ad Copywriting", "Custom Audience Exclusions", "Meta Pixel & API tracking setup", "Retargeting Ad Funnels"]
    },
    {
      id: "ai-calling",
      title: "AI Calling Agent Solutions",
      icon: <Zap className="h-6 w-6 text-tech-blue" />,
      tag: "Conversational AI / Outbound Sales / CRM Integration",
      intro: "Deploy conversational voice agents to follow up with leads and handle support 24/7.",
      details: "Scale your sales team with automated, natural voice agents. Our AI callers can call cold lists, qualify online leads within seconds of submission, and book appointments directly on your calendars, handling hundreds of simultaneous calls with human-like conversation.",
      features: ["Natural Language Processing scripts", "Realtime CRM sync", "Multi-accent speech recognition", "Calendar scheduling integrations"]
    }
  ];

  return (
    <div className="relative w-full pt-20 overflow-hidden">
      
      {/* Header Section */}
      <section className="bg-gradient-navy text-white py-16 md:py-24 relative overflow-hidden">
        <div className="glow-spot top-1/4 left-1/4"></div>
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">Digital Scale-up</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-2 font-heading">Global IT Services</h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Powering modern businesses with robust application architectures, targeted pay-per-click lead pipelines, and AI-driven automation.
          </p>
        </motion.div>
      </section>

      {/* Services List Sections */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {itServices.map((service, index) => (
            <motion.div
              key={index}
              id={service.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-slate-800 pb-16 last:border-0 last:pb-0"
            >
              {/* Content block */}
              <div className={`lg:col-span-7 flex flex-col space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="inline-flex items-center self-start px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-tech-blue">
                  {service.tag}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading flex items-center">
                  <span className="p-2.5 bg-slate-800 rounded-xl mr-3 inline-block">
                    {service.icon}
                  </span>
                  {service.title}
                </h2>
                <p className="text-base text-slate-300 font-medium">
                  {service.intro}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {service.details}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-accent-gold flex-shrink-0" />
                      <span className="text-xs text-slate-300 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Design Visual Card */}
              <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <motion.div 
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="glass-card-dark rounded-3xl p-8 border border-slate-800/80 shadow-2xl relative overflow-hidden group cursor-pointer"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-tech-blue/10 rounded-full blur-xl group-hover:bg-tech-blue/20 transition-colors"></div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-accent-gold">Why it matters</h4>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    We focus entirely on the end business conversion. Whether it means saving thousands on server fees or creating high-intent pipelines, our code and ad managers are optimized for revenue.
                  </p>
                  <div className="pt-6 mt-6 border-t border-slate-800">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center w-full py-2.5 rounded-full text-xs font-bold bg-tech-blue text-white hover:bg-white hover:text-primary-navy transition-colors shadow-md"
                      >
                        Enquire for this service
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Target Audiences Grid */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading">
              Tailored For Global Tech Scale-up
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Our digital solutions are adapted to resolve specific pain points for multiple sectors:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {targetAudiences.map((audience, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.05)" }}
                className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm cursor-pointer transition-all"
              >
                <h4 className="font-bold text-primary-navy text-sm font-heading">{audience.title}</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{audience.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
