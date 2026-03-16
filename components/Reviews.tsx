'use client';

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'خالد الدوسري',
    role: 'المدير التنفيذي',
    content: 'خدمة ممتازة وفريق محترف. ساعدونا في زيادة مبيعاتنا بشكل ملحوظ خلال فترة قصيرة. أنصح بشدة بالتعامل معهم.',
    rating: 5,
  },
  {
    name: 'سارة المنصوري',
    role: 'مديرة التسويق',
    content: 'تجربة رائعة من البداية للنهاية. استراتيجياتهم التسويقية مبتكرة وفعالة جداً، وقد لمسنا الفرق في تفاعل العملاء.',
    rating: 5,
  },
  {
    name: 'فيصل العتيبي',
    role: 'مؤسس شركة ناشئة',
    content: 'أفضل قرار اتخذناه لشركتنا هو التعاون مع قيّم. النتائج فاقت توقعاتنا بكثير، والاحترافية في التعامل لا مثيل لها.',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            ماذا يقول <span className="text-orange-500">عملاؤنا</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-400 leading-relaxed"
          >
            نفخر بالثقة التي يمنحنا إياها شركاء نجاحنا، ونسعى دائماً لتقديم أفضل ما لدينا.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 relative hover:bg-zinc-900 transition-colors"
            >
              <Quote className="absolute top-8 left-8 w-10 h-10 text-orange-500/10 rotate-180" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-zinc-300 leading-relaxed mb-8 relative z-10">
                "{review.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-600/20 flex items-center justify-center text-orange-500 font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-zinc-500 text-sm">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
