import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden hero-gradient px-4 md:px-8 mb-16 pt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10 order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight whitespace-nowrap">
            이제 AI를 부리는 <br className="hidden md:block"/><span className="text-primary-light">주인이 되십시오.</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant mb-8 max-w-lg">
            35년 IT 실무 경력의 전문가가 시니어의 눈높이에서 가장 쉬운 디지털 예술과 혁신을 안내합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a className="flex items-center justify-center px-8 h-12 md:h-14 bg-primary text-white rounded-[8px] font-bold text-center hover:bg-primary-light transition-all shadow-lg text-lg" href="#course">정규 과정 알아보기</a>
            <a className="flex items-center justify-center px-8 h-12 md:h-14 border border-surface-dim bg-white text-primary rounded-[8px] font-bold text-center hover:bg-surface transition-all text-lg" href="#special">원데이 특강 신청</a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative order-1 md:order-2 h-[400px] md:h-[500px] rounded-[8px] overflow-hidden border border-primary/10 bg-white shadow-md hover:shadow-lg transition-all"
        >
          <iframe frameBorder="0" height="100%" src="https://my.spline.design/nexbotrobotcharacterconceptforpersonaluse-81t0s8s7V96dymtrxkQgk2rH/" title="AI Robot Concept" width="100%"></iframe>
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-[8px]"></div>
        </motion.div>
      </div>
    </section>
  );
}
