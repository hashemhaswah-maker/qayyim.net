'use client';

import { motion } from 'motion/react';
import { Search, PenTool, Code2, LineChart } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'تحليل احتياجات العميل',
    description: 'ندرس متطلباتك بعناية لفهم أهدافك وتحديد التحديات التي تواجهها.',
    icon: Search,
  },
  {
    number: '02',
    title: 'تصميم الحل المناسب',
    description: 'نبتكر استراتيجيات وتصاميم مخصصة تتوافق مع هويتك ورؤيتك المستقبلية.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'التنفيذ والتطوير',
    description: 'نحول الأفكار إلى واقع باستخدام أحدث التقنيات وأفضل الممارسات البرمجية.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'القياس والتحسين المستمر',
    description: 'نراقب الأداء باستمرار ونقدم تحليلات دقيقة لضمان تحقيق أفضل النتائج.',
    icon: LineChart,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 bg-zinc-950 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            كيف نعمل؟
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-400 leading-relaxed"
          >
            منهجية عمل واضحة وشفافة تضمن لك الحصول على أفضل النتائج في كل مرحلة
            من مراحل المشروع.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-orange-500/20 to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center mb-8 relative group-hover:border-orange-500 transition-colors duration-300 shadow-xl">
                  <div className="absolute inset-0 rounded-full bg-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <step.icon className="w-8 h-8 text-zinc-400 group-hover:text-orange-500 transition-colors" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center shadow-lg border-4 border-zinc-950">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
