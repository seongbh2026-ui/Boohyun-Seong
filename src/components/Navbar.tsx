import { Menu } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-surface-dim shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 md:px-8 h-20">
        <div className="text-xl md:text-2xl font-bold text-primary tracking-tight">Boohyun Seong</div>
        <div className="hidden md:flex gap-8 items-center h-full">
          <a className="text-on-surface-variant hover:text-primary-light transition-colors duration-200 font-semibold flex items-center h-12" href="#profile">Profile</a>
          <a className="text-on-surface-variant hover:text-primary-light transition-colors duration-200 font-semibold flex items-center h-12" href="#course">Regular Course</a>
          <a className="text-on-surface-variant hover:text-primary-light transition-colors duration-200 font-semibold flex items-center h-12" href="#special">Special Class</a>
          <a href="#course" className="flex items-center justify-center ml-2 px-6 h-12 bg-primary text-white rounded-[8px] font-semibold hover:bg-primary-light transition-all shadow-sm">
            Register Now
          </a>
        </div>
        <button 
          className="md:hidden text-primary flex items-center justify-center w-12 h-12" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-surface-dim overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-2">
              <a className="text-on-surface-variant font-semibold flex items-center h-12 px-2 hover:bg-surface rounded-[8px]" href="#profile" onClick={() => setIsOpen(false)}>Profile</a>
              <a className="text-on-surface-variant font-semibold flex items-center h-12 px-2 hover:bg-surface rounded-[8px]" href="#course" onClick={() => setIsOpen(false)}>Regular Course</a>
              <a className="text-on-surface-variant font-semibold flex items-center h-12 px-2 hover:bg-surface rounded-[8px]" href="#special" onClick={() => setIsOpen(false)}>Special Class</a>
              <a href="#course" onClick={() => setIsOpen(false)} className="flex items-center justify-center w-full h-12 mt-2 bg-primary text-white rounded-[8px] font-semibold">
                Register Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
