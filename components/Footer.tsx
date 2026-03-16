'use client';

import { Twitter, Linkedin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="text-2xl font-bold tracking-tight text-orange-500 flex items-center gap-2 mb-6">
              قيّم
            </a>
            <p className="text-zinc-400 leading-relaxed mb-8">
              نحن شركة رائدة في تقديم الحلول الرقمية المبتكرة، نهدف إلى تمكين
              الشركات من تحقيق أهدافها والنمو في العصر الرقمي.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="text-zinc-400 hover:text-orange-500 transition-colors">خدماتنا</a></li>
              <li><a href="#why-us" className="text-zinc-400 hover:text-orange-500 transition-colors">لماذا نحن</a></li>
              <li><a href="#how-it-works" className="text-zinc-400 hover:text-orange-500 transition-colors">آلية العمل</a></li>
              <li><a href="#contact" className="text-zinc-400 hover:text-orange-500 transition-colors">تواصل معنا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">الخدمات</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">إدارة السمعة الرقمية</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">تطوير المواقع</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">حلول الذكاء الاصطناعي</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">التسويق الرقمي</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">أتمتة الأعمال</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">معلومات التواصل</h4>
            <ul className="space-y-4">
              <li className="text-zinc-400">عمان الاردن 11511</li>
              <li className="text-zinc-400 text-right" dir="ltr">+962 7 8256 1787</li>
              <li className="text-zinc-400">support@qayyim.net</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            © {currentYear} قيّم. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">سياسة الخصوصية</a>
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
