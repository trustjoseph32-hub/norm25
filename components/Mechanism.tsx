
import React from 'react';
import { Activity, BrainCircuit, Zap, ArrowRight } from 'lucide-react';

const Mechanism: React.FC = () => {
  return (
    <section className="py-24 bg-neuro-bg relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-20">
          <span className="text-neuro-teal font-semibold tracking-wider uppercase text-sm">Методология</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 text-neuro-dark max-w-4xl mx-auto leading-tight">
            Почему выходные не восстанавливают?
          </h2>
          <div className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            <p>Отдых лечит усталость, но не меняет нейронные паттерны. Мы работаем на трех уровнях, чтобы вернуть вам управление состоянием.</p>
          </div>
        </div>

        <div className="relative">
          {/* Desktop Line Connector */}
          <div className="hidden md:block absolute top-[45px] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-neuro-teal/20 via-neuro-teal/60 to-neuro-teal/20 z-0"></div>

          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {/* Phase 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-neuro-soft flex items-center justify-center shadow-lg mb-6 relative z-10 group-hover:border-neuro-teal transition-colors duration-300">
                <Activity size={32} className="text-neuro-teal" />
                {/* Mobile Connector */}
                <div className="md:hidden absolute bottom-[-40px] left-1/2 w-0.5 h-10 bg-neuro-teal/30"></div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-neuro-dark">1. Регуляция</h3>
              <div className="bg-neuro-teal/10 px-3 py-1 rounded-full text-xs font-bold text-neuro-teal mb-4">Недели 1-4</div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                Восстановление базовой физиологии. Снижение кортизола. Работа с телом и выходом из «замирания».
              </p>
            </div>

            {/* Phase 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-neuro-soft flex items-center justify-center shadow-lg mb-6 relative z-10 group-hover:border-neuro-teal transition-colors duration-300">
                <BrainCircuit size={32} className="text-neuro-teal" />
                 {/* Mobile Connector */}
                 <div className="md:hidden absolute bottom-[-40px] left-1/2 w-0.5 h-10 bg-neuro-teal/30"></div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-neuro-dark">2. Реструктуризация</h3>
              <div className="bg-neuro-teal/10 px-3 py-1 rounded-full text-xs font-bold text-neuro-teal mb-4">Недели 5-8</div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                Работа с когнитивными искажениями (CBT). Разбор жестких требований к себе и перфекционизма.
              </p>
            </div>

            {/* Phase 3 */}
            <div className="flex flex-col items-center text-center group">
               <div className="w-24 h-24 bg-white rounded-full border-4 border-neuro-soft flex items-center justify-center shadow-lg mb-6 relative z-10 group-hover:border-neuro-teal transition-colors duration-300">
                <Zap size={32} className="text-neuro-teal" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-neuro-dark">3. Активация</h3>
              <div className="bg-neuro-teal/10 px-3 py-1 rounded-full text-xs font-bold text-neuro-teal mb-4">Недели 9-12</div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                Построение жизни на основе ценностей (ACT). Возврат в состояние Твердой нормы.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mechanism;
