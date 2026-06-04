import { Calendar, Brain, Pencil, Smile } from 'lucide-react';
import { motion } from 'motion/react';

const specialties = [
  {
    title: '도입: 시니어 고민 해결',
    desc: '디지털 격차에 대한 막연한 불안감을 해소하고, AI가 우리의 삶을 어떻게 풍요롭게 만드는지 공감의 시간을 갖습니다.',
    Icon: Brain
  },
  {
    title: '전개: 3초의 기적',
    desc: '단 몇 번의 터치로 비서를 만들고 시를 쓰고, 상상 속의 풍경을 아름다운 유화로 탄생시키는 실습 중심의 시간입니다.',
    Icon: Pencil
  },
  {
    title: '마무리: 마음 챙김',
    desc: 'AI 예술을 명상과 접목하여 자신의 내면을 들여다보고, 자존감을 높이는 따뜻한 치유의 시간으로 마무리합니다.',
    Icon: Smile
  }
];

export function SpecialClass() {
  return (
    <section className="py-24 px-4 md:px-8 bg-white" id="special">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">원데이 특강: 스마트폰 속 AI 활용</h2>
            <p className="text-xl text-on-surface-variant font-medium">10분 만에 화가 되고 작가가 되는 마법 같은 시간을 경험하세요.</p>
          </div>
          <button className="flex items-center justify-center gap-3 shrink-0 h-14 md:h-12 px-8 bg-surface text-primary border border-surface-dim rounded-[8px] font-bold hover:bg-surface-dim transition-all shadow-sm">
            <Calendar className="w-5 h-5" /> 특강 일정 확인하기
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {specialties.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bento-card p-10 group"
            >
              <div className="mb-8 w-16 h-16 bg-surface border border-surface-dim rounded-[8px] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shadow-sm">
                <item.Icon className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-primary mb-4">{item.title}</h4>
              <p className="text-on-surface-variant leading-relaxed font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
