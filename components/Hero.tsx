
import React from 'react';
import { ArrowRight, BatteryWarning, Users } from 'lucide-react';
import Button from './Button';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neuro-teal/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neuro-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-neuro-soft/40 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
        
        {/* Social Proof / Scarcity Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neuro-teal/10 border border-neuro-teal/20 mb-8 text-sm font-semibold text-neuro-dark animate-fade-in shadow-sm">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-gray-400 border-2 border-white"></div>
          </div>
          <span className="ml-2">Старт 25 января. Всего 12 мест</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neuro-dark mb-6 leading-[1.1] tracking-tight">
          Выход из апатии <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neuro-teal to-neuro-accent">
             и функционального выгорания
          </span>
        </h1>

        <div className="mb-8 space-y-2">
            <p className="text-xl md:text-2xl text-gray-500 font-serif italic">
              Усталость, которую не лечит сон.
            </p>
            <p className="text-xl md:text-2xl text-gray-500 font-serif italic">
              Тяжесть, которую не снимает массаж.
            </p>
        </div>

        <div className="mb-10 max-w-2xl mx-auto space-y-4">
           <p className="text-lg text-gray-600 leading-relaxed">
             Система восстановления нейрохимии и вкуса к жизни за 12 недель. Перестаньте работать на «автопилоте» через доказательную нейрофизиологию.
           </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button onClick={onCtaClick} className="shadow-neuro-teal/30 shadow-lg scale-105">
            Смотреть программу восстановления
            <ArrowRight size={18} />
          </Button>
          
          <p className="text-xs text-gray-400 mt-2">
            Вы ничего не платите сейчас. Интервью — это знакомство.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
