import { Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactCta() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 mb-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-primary text-white rounded-[8px] p-8 md:p-16 lg:p-20 flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-light/20 rounded-full -ml-48 -mb-48 blur-[100px]"></div>
        
        <div className="flex-[3] text-center md:text-left z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">변화는 지금 이 순간<br/>시작됩니다.</h2>
          <p className="text-lg md:text-xl text-white/80 mb-10 font-medium">
            교육 출강, 기관 특강 및 협업 문의를 기다립니다. <br className="hidden md:block"/>
            어려운 기술을 가장 따뜻한 언어로 전달하겠습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
            <div className="flex items-center justify-center md:justify-start gap-4 h-14 px-6 rounded-[8px] bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md cursor-pointer border border-white/5">
              <Mail className="text-primary-light w-6 h-6" />
              <span className="text-lg font-semibold tracking-wide">seongbh2026@gmail.com</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 h-14 px-6 rounded-[8px] bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md cursor-pointer border border-white/5">
              <Phone className="text-primary-light w-6 h-6" />
              <span className="text-lg font-semibold tracking-wider">010-4142-5432</span>
            </div>
          </div>
        </div>
        
        <div className="flex-[2] w-full z-10 flex justify-center mt-8 md:mt-0">
          <div className="rounded-[8px] overflow-hidden border border-white/10 shadow-2xl bg-white/5 p-3 w-full max-w-sm backdrop-blur-md">
            <div className="w-full h-full rounded-[4px] overflow-hidden relative group">
                <img alt="Futuristic AI interface" className="w-full object-cover rounded-[4px] transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAVD3DN8gQgurr7lZV02tO5-_Fme1v8EsZ4fdr5qHZopsylxMf6UToGj1CwgLgShHgNWLaYLKgoeV_Tl_LVH4cAKh1e67Byk-88zAgOP_JQ4oLn3JwRN3tk1ryNrF72W0A1AW6oCI3D3z2SXgtdZyiJNm__x5IgsxMxhi7MDvHch5L96nqY-oXwXf5XqxABXVUHl8MvbXYKnC32EaI9HScgdhuftY3QEg25r_2E6WtjFGuSvm2DeEMqUjKeaG1bBysRI5RVXJeB9g" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
