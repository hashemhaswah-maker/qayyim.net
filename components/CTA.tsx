'use client';

import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-orange-600">
      <div className="absolute inset-0 bg-gradient-to-t from-orange-900/50 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]">
            ابدأ رحلتك نحو <br />
            <span className="text-white/90">النجاح الرقمي</span> اليوم
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            لا تدع الفرصة تفوتك. انضم إلى مئات الشركات التي حققت نمواً استثنائياً
            مع خدماتنا المبتكرة.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-white text-orange-500 font-bold text-xl hover:bg-zinc-100 transition-all shadow-2xl hover:shadow-white/20 group"
          >
            تواصل معنا
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
