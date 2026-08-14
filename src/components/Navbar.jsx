import React from 'react';
import { motion } from 'framer-motion';
import { LayoutTemplate, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center"
    >
      <div className="flex items-center gap-2 text-white font-heading font-bold text-xl">
        <LayoutTemplate className="text-accent" />
        <span>Studio<span className="text-accent">X</span></span>
      </div>
      
      <div className="hidden md:flex gap-8 text-sm font-medium text-text-secondary">
        <a href="#work" className="hover:text-white transition-colors">Work</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>
      
      <button className="md:hidden text-white">
        <Menu />
      </button>
    </motion.nav>
  );
};

export default Navbar;
