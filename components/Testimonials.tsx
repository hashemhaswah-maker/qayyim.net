'use client';

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'المدير التنفيذي، شركة التقنية الحديثة',
    content: 'تجربتنا مع قيّم كانت استثنائية. فريق محترف، حلول مبتكرة، ودعم فني على مدار الساعة. لقد ساعدونا في تحقيق أهدافنا الرقمية بكفاءة عالية.',
    image: 'https://picsum.photos/seed/ahmed/100/100',
  },
  {
    name: 'سارة عبدالله',
    role: 'مؤسس، متجر الأناقة',
    content: 'منذ أن بدأنا العمل مع قيّم، لاحظنا تحسناً كبيراً في مبيعاتنا وتفاعل عملائنا. استراتيجياتهم التسويقية كانت دقيقة وفعالة جداً.',
    image: 'https://picsum.photos/seed/sara/100/100',
  },
  {
    name: 'خالد العتيبي',
    role: 'مدير التسويق، مجموعة الرواد',
    content: 'احترافية عالية في التعامل وسرعة في الإنجاز. تصميم الموقع الجديد كان رائعاً وتجربة المستخدم أصبحت أفضل بكثير مما كنا نتوقع.',
    image: 'https://picsum.photos/seed/khalid/100/100',
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-zinc-900/30 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            ماذا يقول <span className="text-orange-500">عملاؤنا</span>؟
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-400 leading-relaxed"
          >
            نفخر بثقة عملائنا ونسعى دائماً لتقديم أفضل الخدمات التي تلبي تطلعاتهم
            وتتجاوز توقعاتهم.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 relative group hover:bg-zinc-900 transition-colors"
            >
              <Quote className="w-12 h-12 text-orange-500/20 absolute top-8 right-8 group-hover:text-orange-500/40 transition-colors" />
              
              <div className="flex items-center gap-4 mb-8">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={64}
                  height={64}
                  className="rounded-full object-cover border-2 border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
              
              <p className="text-zinc-400 leading-relaxed relative z-10 italic">
                &quot;{testimonial.content}&quot;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
