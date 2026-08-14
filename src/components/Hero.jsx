import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-24 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-4xl mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-block border border-accent/30 rounded-full px-4 py-1.5 text-accent text-sm font-medium mb-6 backdrop-blur-md bg-accent/5"
        >
          Available for freelance work
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-8"
        >
          Visual Design <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">
            Elevated.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mb-12 leading-relaxed"
        >
          I craft compelling digital experiences through striking posters, engaging animations, 
          and conversion-focused layouts. Every pixel has a purpose.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-6 md:left-12 animate-bounce"
      >
        <a href="#work" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text-secondary hover:text-white hover:border-white/50 transition-all">
          <ArrowDown size={20} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
