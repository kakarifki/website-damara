import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, categories } from '../data';
import Card from './Card';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredData = activeCategory === 'All' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeCategory);

  return (
    <section id="work" className="py-24 px-6 md:px-12 min-h-screen">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Selected Work</h2>
          <p className="text-text-secondary max-w-lg">A collection of my recent projects across different disciplines.</p>
        </div>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-accent text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'bg-white/5 text-text-secondary hover:bg-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry-style Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredData.map((item, index) => (
            <Card key={item.id} item={item} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredData.length === 0 && (
        <div className="py-20 text-center text-text-secondary">
          <p>No projects found in this category.</p>
        </div>
      )}
    </section>
  );
};

export default Gallery;
