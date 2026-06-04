import { PenTool, Wand2, Layout, Video, Globe, PartyPopper } from 'lucide-react';
import { motion } from 'motion/react';

const courses = [
  { step: 1, title: 'AI와 첫 대면', desc: '"AI는 누구인가? 어떻게 다룰 것인가"', highlight: '프롬프트 입문', Icon: PenTool },
  { step: 2, title: '바이브 코딩', desc: '홈페이지와 앱프로그램 구현', highlight: '이미지 업스케일링', Icon: Wand2 },
  { step: 3, title: '모바일 AI 활용', desc: '실생활에서 실용적인 AI 활용', highlight: '디지털 카드 제작', Icon: Layout },
  { step: 4, title: 'NotebookLM 기반', desc: '문서호환 사무직 활용방안', highlight: 'AI 영상 제작 기초', Icon: Video },
  { step: 5, title: '자동화 프로그램', desc: '자동화 툴을 이용한 구현', highlight: '배경 합성 및 생성', Icon: Globe },
  { step: 6, title: '디지털 존재론', desc: '나를 디지털로 존재하게 만든다.', highlight: '수료식 및 전시회', Icon: PartyPopper, primary: true },
];

export function RegularCourse() {
  return (
    <section className="py-24 bg-surface border-y border-surface-dim" id="course">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="inline-block px-4 py-1.5 bg-primary/5 text-primary border border-primary/20 rounded-[8px] text-sm font-bold tracking-wide mb-6">6주 정규 과정</span>
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">AI와 함께하는 미래<br/>'나의 가장 아름다운 순간'</h2>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-xl">대상: 시니어 30명 한정 (스마트폰만 있으면 누구든 참여 가능)</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={course.step}
              className={`p-8 flex flex-col justify-between ${
                course.primary 
                  ? 'bg-primary text-white shadow-xl rounded-[8px] transform hover:-translate-y-2 transition-all duration-300' 
                  : 'bento-card'
              }`}
            >
              <div>
                <div className={`w-14 h-14 flex items-center justify-center font-bold text-2xl mb-8 rounded-[8px] ${course.primary ? 'bg-white/10 text-white' : 'bg-surface text-primary border border-surface-dim shadow-sm'}`}>
                  {course.step}
                </div>
                <h4 className={`text-2xl font-bold mb-3 ${course.primary ? 'text-white' : 'text-primary'}`}>{course.title}</h4>
                <p className={`font-medium text-base ${course.primary ? 'text-white/80' : 'text-on-surface-variant'}`}>{course.desc}</p>
              </div>
              <div className={`mt-10 pt-6 border-t flex items-center gap-3 ${course.primary ? 'border-white/20 text-white' : 'border-surface-dim text-primary'}`}>
                <course.Icon className="w-6 h-6 opacity-80" />
                <span className="font-semibold">{course.highlight}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
