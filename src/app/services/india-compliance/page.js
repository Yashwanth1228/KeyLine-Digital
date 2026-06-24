"use client";

import Link from "next/link";
import { ShieldCheck, Scale, Award, Landmark, FileText, CheckCircle, FileCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function IndiaComplianceServices() {
  const targetAudiences = [
    { title: "Startups & Tech Co's", desc: "Trademark registration to protect intellectual property and secure brand value." },
    { title: "Food Businesses", desc: "Mandatory FSSAI licenses ranging from basic registrations to central government approvals." },
    { title: "Traders & Packers", desc: "LMPC certifications for packaging standards and weights clearance." },
    { title: "Importers", desc: "WLMPC and packaging certifications required for custom clearance in Indian ports." },
    { title: "Jewellery Merchants", desc: "BIS Hallmark registration to legally trade gold and silver ornament commodities." },
    { title: "Exporters & Manufacturers", desc: "Halal certifications for consumer commodities targeted to Middle Eastern and international markets." },
  ];

  const complianceServices = [
    {
      id: "trademark",
      title: "Trademark Registration",
      icon: <Scale className="h-6 w-6 text-compliance-blue" />,
      tag: "Intellectual Property / Brand Protection",
      intro: "Protect your brand name, slogan, and corporate logo from unauthorized competitors.",
      details: "A trademark grants exclusive rights to use your brand identity nationwide. We manage the entire procedure: conducting thorough trademark availability searches, choosing the correct class of goods, filing the application, responding to initial registry objections, and representing your brand until final registration.",
      features: ["Brand Availability Search Reports", "Class Selection Consultation", "Objection Draft Assistance", "TM Status Notifications"]
    },
    {
      id: "hallmark",
      title: "Hallmark Support",
      icon: <Award className="h-6 w-6 text-compliance-blue" />,
      tag: "BIS Registration / Gold & Silver Jewellery",
      intro: "Acquire mandatory Bureau of Indian Standards (BIS) Hallmark licensing for gold/silver products.",
      details: "To trade gold or silver items in India, jewelers must be registered with BIS. We coordinate the submission of required documentation, verify store registration parameters, and guide you through the process of obtaining hallmarking licensing.",
      features: ["BIS Portal Documentation Prep", "Retail Store Registration", "Renewal Timelines Management", "Marking Standard Guidelines"]
    },
    {
      id: "fssai",
      title: "FSSAI Registration",
      icon: <ShieldCheck className="h-6 w-6 text-compliance-blue" />,
      tag: "Food Safety & Standards Authority of India",
      intro: "Obtain mandatory food safety registrations and state or central FSSAI licenses.",
      details: "Any entity handling food—including manufacturing, packaging, catering, trading, or importing—must hold an active FSSAI registration or license. We assist in determining whether your turnover warrants a Basic Registration, a State License, or a Central License, preparing perfect applications to avoid rejection.",
      features: ["FOSCOS Account Registration", "Turnover Classification Audit", "Food Category Mapping", "Advisory on Kitchen Norms"]
    },
    {
      id: "lmpc",
      title: "LMPC Registration",
      icon: <FileText className="h-6 w-6 text-compliance-blue" />,
      tag: "Legal Metrology Packaged Commodities",
      intro: "Mandatory declaration registration for importers, manufacturers, and packers of goods.",
      details: "Under Rule 27 of the Legal Metrology (Packaged Commodities) Rules, every packer or importer of pre-packaged goods must register their packaging format. We coordinate the LMPC registration process, verifying that your label declarations (importer address, net weight, customer care details, MRP) comply with legal requirements.",
      features: ["Label Declaration Audits", "Importer & Packer Filings", "Department Liaison Services", "Fee Structure Verification"]
    },
    {
      id: "wlmpc",
      title: "WLMPC Support",
      icon: <Landmark className="h-6 w-6 text-compliance-blue" />,
      tag: "Weight & Measurement Approvals",
      intro: "Comprehensive guidance for Weight and Measurement approvals from the Legal Metrology Department.",
      details: "If your business manufactures, exports, or imports weights or measuring instruments, you must secure approvals from Legal Metrology. We provide complete file preparation, department coordination, and compliance advisory services to guide you through these detailed requirements.",
      features: ["Model Approval Submissions", "Calibration Verification", "State-level Liaisoning", "Documentation Drafting"]
    },
    {
      id: "halal",
      title: "Halal Certificate Support",
      icon: <FileCheck className="h-6 w-6 text-compliance-blue" />,
      tag: "Global Food & Consumer Goods Compliance",
      intro: "Obtain recognized Halal certifications to export consumer products and cosmetics internationally.",
      details: "Halal certification is vital for exporting food and consumer goods to Middle Eastern and international markets. We guide you through the process of aligning with Halal standards, coordinating audits, and managing documentation to secure certification from recognized bodies.",
      features: ["Ingredient Analysis Audits", "Halal Standards Training", "Audit Coordination Support", "Global Authority Recognition"]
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
          <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">Government Licensing</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-2 font-heading">India Compliance Services</h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Protecting your brand name, securing product safety registrations, and maintaining package declaration compliance with zero hassle.
          </p>
        </motion.div>
      </section>

      {/* Services List Sections */}
      <section className="py-20 bg-white text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {complianceServices.map((service, index) => (
            <motion.div
              key={index}
              id={service.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-slate-100 pb-16 last:border-0 last:pb-0"
            >
              {/* Content block */}
              <div className={`lg:col-span-7 flex flex-col space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="inline-flex items-center self-start px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-compliance-blue">
                  {service.tag}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading flex items-center">
                  <span className="p-2.5 bg-slate-50 rounded-xl mr-3 inline-block border border-slate-100">
                    {service.icon}
                  </span>
                  {service.title}
                </h2>
                <p className="text-base text-slate-700 font-medium">
                  {service.intro}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  {service.details}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-accent-gold-dark flex-shrink-0" />
                      <span className="text-xs text-slate-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Design Visual Card */}
              <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <motion.div 
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-lg relative overflow-hidden group cursor-pointer"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-compliance-blue/5 rounded-full blur-xl"></div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-primary-navy">Compliance Standard</h4>
                  <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                    Indian regulatory authorities enforce strict documentation standards. Small mistakes in layout declarations or class filing will trigger rejection. We handle the files carefully to ensure a smooth registration process.
                  </p>
                  <div className="pt-6 mt-6 border-t border-slate-200">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center w-full py-2.5 rounded-full text-xs font-bold bg-primary-navy text-white hover:bg-accent-gold hover:text-primary-navy transition-colors shadow-md"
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
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading">
              Catering to Indian Retailers & Manufacturers
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Our compliance filing setups are structured to resolve requirements for various business structures:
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
