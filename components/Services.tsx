'use client';

import { motion } from 'motion/react';
import { ShieldCheck, MonitorSmartphone, BrainCircuit, Headphones, TrendingUp, Settings2 } from 'lucide-react';

const services = [
  {
    title: 'إدارة السمعة الرقمية',
    description: 'نحمي علامتك التجارية ونعزز صورتها الإيجابية عبر جميع المنصات الرقمية.',
    icon: ShieldCheck,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
  },
  {
    title: 'تطوير المواقع الإلكترونية',
    description: 'تصميم وتطوير مواقع وتطبيقات عصرية تضمن تجربة مستخدم استثنائية.',
    icon: MonitorSmartphone,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
  },
  {
    title: 'حلول الذكاء الاصطناعي',
    description: 'دمج تقنيات الذكاء الاصطناعي لتحليل البيانات وتحسين اتخاذ القرارات.',
    icon: BrainCircuit,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    title: 'خدمات مراكز الاتصال',
    description: 'دعم فني واحترافي لعملائك على مدار الساعة بأعلى معايير الجودة.',
    icon: Headphones,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
  },
  {
    title: 'التسويق الرقمي',
    description: 'استراتيجيات تسويق مبتكرة لزيادة المبيعات والوصول للجمهور المستهدف.',
    icon: TrendingUp,
    color: 'text-rose-400',
    bg: 'bg-rose-400/10',
  },
  {
    title: 'أتمتة الأعمال',
    description: 'تحويل العمليات اليدوية إلى أنظمة آلية ذكية لزيادة الكفاءة وتقليل التكاليف.',
    icon: Settings2,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative bg-zinc-950">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            خدمات متكاملة <br />
            <span className="text-white">لتحقيق أهدافك الرقمية</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-400 leading-relaxed"
          >
            نقدم مجموعة واسعة من الخدمات المصممة خصيصاً لتلبية احتياجات الشركات
            الحديثة ومساعدتها على التفوق في بيئة تنافسية.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:bg-zinc-900 transition-all duration-300 hover:border-white/10 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-8 relative z-10`}>
                <service.icon className={`w-7 h-7 ${service.color}`} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                {service.title}
              </h3>
              
              <p className="text-zinc-400 leading-relaxed relative z-10">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
