'use client';

import { motion } from 'motion/react';
import { BarChart3, Globe, Cpu, Clock } from 'lucide-react';

const benefits = [
  {
    title: 'نتائج حقيقية قابلة للقياس',
    description: 'نعتمد على البيانات والتحليلات الدقيقة لضمان تحقيق أهدافك بأعلى كفاءة ممكنة.',
    icon: BarChart3,
  },
  {
    title: 'خبرة في الأسواق العالمية',
    description: 'فريقنا يمتلك خبرات واسعة في أسواق متعددة لتقديم حلول تناسب طموحاتك.',
    icon: Globe,
  },
  {
    title: 'تقنيات ذكاء اصطناعي متقدمة',
    description: 'نستخدم أحدث تقنيات الذكاء الاصطناعي لتحسين الأداء وتسريع عجلة النمو.',
    icon: Cpu,
  },
  {
    title: 'دعم احترافي على مدار الساعة',
    description: 'نحن هنا دائماً للإجابة على استفساراتك وتقديم الدعم الفني متى احتجت إليه.',
    icon: Clock,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-32 bg-zinc-900/30 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
            >
              لماذا تختار <span className="text-orange-500">قيّم</span>؟
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto"
            >
              نحن لسنا مجرد مزود خدمة، بل شريك استراتيجي يهدف إلى تحقيق رؤيتك
              وتحويل التحديات إلى فرص نجاح حقيقية.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-900/50 border border-white/5 rounded-2xl p-8 hover:bg-zinc-900 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-orange-600/10 flex items-center justify-center border border-orange-500/20 mb-6">
                  <benefit.icon className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
