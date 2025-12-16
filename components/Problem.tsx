
import React from 'react';
import { Navigation, PauseCircle, LifeBuoy } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="py-24 bg-neuro-dark text-white relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Внешне - живые. <span className="text-gray-500">Внутри - пустые.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
             Вы не лежите на диване. Вы не бездействуете. Но цена этих действий становится непомерной.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 shadow-2xl">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              <Navigation size={28} className="animate-float" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Режим «Автопилот»</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Коллеги видят лидера, а вы чувствуете себя обманщиком. Главная эмоция - не грусть, а <b className="text-white">тревожная анестезия</b>. Вы делаете дела, но <b className="text-white">ничего не чувствуете</b>.
            </p>
          </div>

          {/* Card 2 - Functional Freeze */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="w-14 h-14 bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-2xl flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
              <PauseCircle size={28} className="animate-pulse-slow" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Функциональное замирание</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              «Я знаю, что делать и как, но <b className="text-white">сижу и не делаю</b>». Накопленная тревога дезориентирует. Вы часами зависаете перед задачами, а воля больше не работает.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 shadow-2xl">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-2xl flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform">
              <LifeBuoy size={28} className="animate-wiggle" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Усталость «Спасателя»</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Вы тащите на себе команду и семью. Этот невидимый труд истощает. <b className="text-white">Чувство вины за отдых</b> возникает раньше, чем мысль о самом отдыхе.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
