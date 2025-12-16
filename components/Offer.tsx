
import React from 'react';
import { Check, Calendar, Clock, ArrowRight, XCircle, CheckCircle2 } from 'lucide-react';
import { STACK_ITEMS, TRANSFORMATION_ROWS } from '../constants';
import Button from './Button';

interface OfferProps {
  onCtaClick: () => void;
}

const Offer: React.FC<OfferProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* 1. Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-neuro-dark leading-tight">
            Системный протокол восстановления <br className="hidden md:block" />
            <span className="text-neuro-teal">нейрохимии и вкуса к жизни</span>
          </h2>
          <p className="text-gray-600 mt-6 text-lg">
            Перестаньте имитировать жизнь. Начните её чувствовать.
          </p>
        </div>

        {/* 2. Transformation Visualization */}
        {/* Mobile View: Cards */}
        <div className="md:hidden space-y-6 mb-16">
          {TRANSFORMATION_ROWS.map((row, index) => (
            <div key={index} className="rounded-2xl overflow-hidden border border-gray-100 shadow-md">
               <div className="bg-gray-50 p-4 border-b border-gray-100">
                 <h4 className="font-serif font-bold text-lg text-gray-800 text-center">{row.aspect}</h4>
               </div>
               <div className="p-5 bg-red-50/50 text-gray-600 text-sm leading-relaxed border-b border-gray-100 flex gap-3">
                 <XCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                 <div>
                   <p className="font-bold text-xs text-red-400 uppercase mb-1">Было</p>
                   {row.before}
                 </div>
               </div>
               <div className="p-5 bg-neuro-teal/5 text-neuro-dark text-sm font-medium leading-relaxed flex gap-3">
                 <CheckCircle2 size={20} className="text-neuro-teal flex-shrink-0 mt-0.5" />
                 <div>
                   <p className="font-bold text-xs text-neuro-teal uppercase mb-1">Стало</p>
                   {row.after}
                 </div>
               </div>
            </div>
          ))}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block mb-16 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
          <div className="grid grid-cols-2 bg-gray-50 border-b border-gray-200">
             <div className="p-6 text-center font-bold text-gray-500 text-base uppercase tracking-wider">
               Ваша реальность сейчас
             </div>
             <div className="p-6 text-center font-bold text-neuro-teal text-base uppercase tracking-wider bg-neuro-teal/5">
               Через 12 недель
             </div>
          </div>
          <div className="divide-y divide-gray-100">
            {TRANSFORMATION_ROWS.map((row, index) => (
              <div key={index} className="grid grid-cols-2 group hover:bg-gray-50/50 transition-colors">
                <div className="p-6 bg-white text-gray-500 text-base leading-relaxed border-r border-gray-100 flex gap-4">
                  <div className="w-1 bg-red-200 rounded-full h-full opacity-50"></div>
                  <div>
                     <span className="font-bold block mb-1 text-xs uppercase text-gray-400">{row.aspect}</span>
                     {row.before}
                  </div>
                </div>
                <div className="p-6 bg-neuro-teal/5 text-neuro-dark font-medium text-base leading-relaxed flex gap-4">
                   <div className="w-1 bg-neuro-teal rounded-full h-full opacity-50"></div>
                   <div>
                     <span className="font-bold block mb-1 text-xs uppercase text-neuro-teal">{row.aspect}</span>
                     {row.after}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. "Stack" Value */}
        <div className="bg-gradient-to-b from-neuro-bg to-white rounded-3xl p-1 border border-gray-200 shadow-2xl">
          <div className="bg-white rounded-[20px] p-6 md:p-10">
            <h3 className="text-2xl font-serif font-bold text-neuro-dark mb-8 text-center">
              Стратегическая инвестиция в себя
            </h3>
            
            <div className="space-y-6 mb-12">
              {STACK_ITEMS.map((item, index) => (
                <div key={index} className="flex gap-4 md:gap-6 border-b border-gray-100 last:border-0 pb-6 last:pb-0 items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <Check size={14} strokeWidth={3} />
                    </div>
                  </div>
                  <div className="flex-grow">
                     <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                        <h3 className="text-lg font-bold text-neuro-dark leading-tight">{item.title}</h3>
                        <div className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap self-start md:self-auto ${item.value === 'Бесценно' ? 'bg-neuro-teal text-white' : 'bg-gray-100 text-gray-600'}`}>
                           Ценность: {item.value}
                        </div>
                     </div>
                     <p className="text-gray-500 text-sm leading-relaxed max-w-xl">
                       {item.description}
                     </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 4. Pricing & CTA */}
            <div className="bg-neuro-dark rounded-xl p-6 md:p-10 text-center text-white relative overflow-hidden ring-4 ring-neuro-teal/10">
                <div className="relative z-10">
                    
                    {/* Info Pills */}
                    <div className="flex flex-col md:flex-row justify-center items-center gap-3 mb-10">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/10">
                            <Calendar size={14} className="text-neuro-teal" />
                            <span className="text-xs font-medium text-neuro-soft uppercase tracking-wide">СТАРТ 25 ЯНВАРЯ</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/10">
                            <Clock size={14} className="text-neuro-teal" />
                            <span className="text-xs font-medium text-neuro-soft uppercase tracking-wide">3 месяца работы</span>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-8 md:gap-16 mb-10">
                         {/* Option 2: Full Price (Now Secondary) */}
                         <div className="text-center opacity-70 hover:opacity-100 transition-opacity">
                             <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide">При оплате сразу</p>
                             <div className="flex items-center justify-center gap-2">
                                <span className="text-2xl font-serif font-bold text-white">30 000 ₽</span>
                             </div>
                             <p className="text-[10px] text-neuro-teal mt-1">Выгода 6 000 ₽</p>
                         </div>

                         <div className="md:w-px md:h-16 bg-white/20"></div>

                         {/* Option 1: Monthly (Now Primary) */}
                         <div className="text-center transform scale-110 origin-center">
                             <p className="text-xs text-neuro-teal font-bold mb-2 uppercase tracking-wide bg-neuro-teal/10 inline-block px-2 py-1 rounded">Удобная рассрочка</p>
                             <p className="text-5xl md:text-6xl font-serif font-bold text-white mb-1">12 000 ₽</p>
                             <p className="text-sm text-gray-400">в месяц (3 платежа)</p>
                         </div>
                    </div>
                    
                    <Button 
                      onClick={onCtaClick} 
                      variant="primary" 
                      className="mx-auto w-full md:w-auto md:min-w-[320px] mb-4 shadow-xl shadow-neuro-teal/20 px-8 py-5 text-lg"
                    >
                        Записаться на отбор
                    </Button>
                    
                     <p className="text-xs text-gray-400 mb-2 max-w-sm mx-auto leading-tight opacity-80">
                        Вы ничего не платите сейчас. Интервью — это знакомство, чтобы понять, подходим ли мы друг другу.
                    </p>

                </div>
                
                {/* Background decoration */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-neuro-teal/30 blur-3xl rounded-full"></div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;
