
import React from 'react';
import { Award, Calendar, CheckCircle } from 'lucide-react';

const Facilitator: React.FC = () => {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          
          {/* Avatar / Image */}
          <div className="relative group flex-shrink-0">
            <div className="w-72 h-72 rounded-full overflow-hidden shadow-2xl border-[6px] border-white ring-1 ring-gray-100 relative z-10">
              <img 
                src="https://cicsvdxtasskrbzbqfod.supabase.co/storage/v1/object/public/Temp_Temp/photo_2025-07-18_01-29-13.jpg" 
                alt="Василий Алешин" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-6 -right-2 bg-white p-1 rounded-full z-20 shadow-lg">
                <div className="w-20 h-20 bg-neuro-teal rounded-full flex flex-col items-center justify-center text-white font-bold border-4 border-white">
                  <span className="text-xs opacity-80">Опыт</span>
                  <span className="text-lg leading-none">10+</span>
                  <span className="text-xs opacity-80">лет</span>
                </div>
            </div>
            <div className="absolute inset-0 bg-neuro-teal/20 rounded-full transform scale-110 translate-y-4 -z-0 blur-2xl opacity-60"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl font-serif font-bold text-neuro-dark mb-2">
              Василий Алешин
            </h2>
            <p className="text-xl text-neuro-teal font-medium mb-8 inline-block border-b-2 border-neuro-teal/20 pb-1">
              Клинический психолог, CBT/ACT-терапевт
            </p>
            
            <div className="space-y-6 text-gray-700 mb-8 leading-relaxed text-lg">
              <p>
                Специализируюсь на работе с <b>высокофункциональным выгоранием</b>, тревожными расстройствами и депрессией у предпринимателей и руководителей.
              </p>
              <p>
                Я объединяю доказательную психологию с нейрофизиологией. Моя задача — не просто «поговорить», а перенастроить работу вашей нервной системы, чтобы вы снова почувствовали себя живым.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3 border border-gray-100">
                <CheckCircle size={20} className="text-neuro-teal flex-shrink-0" />
                <span className="text-sm font-medium text-neuro-dark">Высшее клиническое образование</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3 border border-gray-100">
                <CheckCircle size={20} className="text-neuro-teal flex-shrink-0" />
                <span className="text-sm font-medium text-neuro-dark">5000+ часов практики</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Facilitator;
