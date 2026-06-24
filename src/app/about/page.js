"use client";

import Image from "next/image";
import { ShieldCheck, Cpu, Lightbulb, Compass, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const values = [
    {
      icon: <Lightbulb className="h-6 w-6 text-accent-gold" />,
      title: "Inspire",
      description: "We inspire business founders by demonstrating that legal and technical constraints can be overcome efficiently with expert partners."
    },
    {
      icon: <BookOpen className="h-6 w-6 text-accent-gold" />,
      title: "Learn",
      description: "We commit ourselves to continuous learning, keeping up with dynamic government policies and cutting-edge software paradigms."
    },
    {
      icon: <Compass className="h-6 w-6 text-accent-gold" />,
      title: "Lead",
      description: "We help our clients lead their respective niches by operating with clear trademarks, perfect licensing, and superior digital infrastructure."
    }
  ];

  return (
    <div className="relative w-full pt-20 overflow-hidden">
      {/* Page Header */}
      <section className="bg-gradient-navy text-white py-16 md:py-24 relative overflow-hidden">
        <div className="glow-spot top-1/4 left-1/4"></div>
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-accent-gold">Who We Are</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-2 font-heading">About Us</h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Keyline Digital Consultant is a unit of Veneasy Tech Private Limited, driving corporate compliance and technical scale-up.
          </p>
        </motion.div>
      </section>

      {/* Corporate Narrative */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 flex flex-col space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading">
                A Unit of Veneasy Tech Private Limited
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                Founded on the belief that scaling a company should not be hindered by legal complexities or coding backlogs, <strong>Keyline Digital Consultant</strong> serves as an end-to-end partner. 
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                Our parent entity, <strong>Veneasy Tech Private Limited</strong>, has built a legacy of technical consultation and advisory services. By introducing the Keyline Digital Consultant vertical, we have integrated standard legal certifications with robust digital expansion pipelines. 
              </p>
              <div className="p-5 bg-slate-50 border-l-4 border-accent-gold rounded-r-xl">
                <p className="text-xs text-slate-500 italic">
                  &ldquo;Whether you are a trader looking to register a trademark, a manufacturer seeking Hallmark support, or a tech startup seeking to scale mobile applications and AI bots, our team provides unified expertise.&rdquo;
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
                <Image
                  src="/logo.jpg"
                  alt="Keyline Corporate Branding"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Target Audience Showcase */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading">Who We Serve</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              We design specialized workflows catering to diverse industrial sectors across India and global markets.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              "Startups",
              "Traders & Retailers",
              "Manufacturers",
              "Importers",
              "Food Businesses",
              "Jewellery Traders"
            ].map((audience, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-white border border-slate-200/60 p-5 rounded-xl text-center shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="h-2 w-10 bg-accent-gold rounded-full mx-auto mb-3"></div>
                <p className="font-bold text-slate-800 text-xs sm:text-sm">{audience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Motto (Inspire, Learn, Lead) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-primary-navy">Our Core Values</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-navy font-heading mt-2">
              Inspire. Learn. Lead.
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Emblazoned on our logo, these three tenets represent our standard of operations and commitment to excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -5 }}
                className="bg-slate-50 border border-slate-200/50 p-8 rounded-2xl text-center transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-primary-navy flex items-center justify-center text-accent-gold mx-auto mb-5 shadow-md">
                  {val.icon}
                </div>
                <h3 className="font-bold text-lg text-primary-navy font-heading mb-3">{val.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
