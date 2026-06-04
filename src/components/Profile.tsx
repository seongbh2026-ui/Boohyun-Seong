import { Award } from 'lucide-react';
import { motion } from 'motion/react';

export function Profile() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16" id="profile">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-4"
        >
          <div className="md:sticky md:top-32">
            <div className="mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-primary-light inline-block rounded-[8px]"></span>
              <span className="text-primary-light font-bold tracking-widest uppercase text-sm">Instructor Profile</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">성부현</h2>
            <p className="text-lg text-on-surface-variant font-medium mb-6">(Boohyun Seong)</p>
            <p className="text-[17px] text-primary font-semibold mb-8 leading-relaxed">IT 회사 35년 실무 경력 전문가 &amp; <br/>인공지능(AI) 활용전문가 1급</p>
            <div className="rounded-[8px] overflow-hidden bento-card aspect-[4/5] relative bg-surface p-2 shadow-sm">
              <img alt="Professional portrait of Boohyun Seong" className="w-full h-full object-cover rounded-[4px] grayscale opacity-90 transition-all duration-700 hover:grayscale-0 hover:opacity-100 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZg38HhdcsiwSyIkguuttDiDN-20nXyO7nZtBj__H-d8_ogRZjIIy6jla2UO_IuRdGAQuFcA69pSAAfCh265qxbJm4iHHDj3FBK8DTbADggSGFIJxuF1IPsIBG-rhbEodIqpSaI_KjUXk8Rsu23FRtwWw5InZGnYyCQtv-zbQC4biMfKPB8h3b2kfNhGEsXLUpe7UranfF4U1tEa4UAlHPUXkrq0nN7LdZpo1l7TC3gZsC-x8TvNA0m9rVp4aTFtT7A2ktogRDkS_W-A"/>
            </div>
          </div>
        </motion.div>
        
        <div className="md:col-span-8 flex flex-col gap-8 md:pt-14">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface p-8 rounded-[8px] border-l-4 border-l-primary shadow-sm"
          >
            <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
              <span className="p-2 bg-white rounded-[8px] shadow-sm"><Award className="text-primary-light w-6 h-6" /></span> 핵심 경력 및 자격
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
              {[
                "2026 AI 활용전문가 1급 자격",
                "2025 AI 활용전문가 2급 자격",
                "동국대학교 석사 학위 취득",
                "(현) 다이나믹소프트 대표이사",
                "(전) 이지시스템 대표",
                "법무부 장관 표창 수상",
                "사회복지사 자격 보유"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-on-surface">
                  <span className="text-primary-light/60 font-bold text-xl w-6">0{i+1}</span>
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-white border border-surface-dim rounded-[8px] bento-card shadow-sm"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">교육 철학</h3>
            <p className="text-[17px] leading-8 text-on-surface-variant italic border-l-[3px] border-primary-light pl-6 py-2 bg-surface">
                "AI는 껍데기일 뿐, 알맹이는 여러분의 인생입니다. <br className="hidden md:block"/>
                35년의 기술 현장 경험을 바탕으로, 막연한 기술 공포증을 해소하고 <br className="hidden md:block"/>
                어르신들의 삶 속에 디지털 자신감을 심어드리는 동반자가 되겠습니다."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
