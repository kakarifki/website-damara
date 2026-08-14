import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Card = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-dark-light cursor-pointer aspect-auto"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
      
      <motion.img 
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        src={item.imageUrl} 
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
        loading="lazy"
      />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 flex flex-col justify-end">
        <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2">{item.category}</span>
        <div className="flex justify-between items-center">
          <h3 className="text-white font-heading text-xl font-semibold">{item.title}</h3>
          {item.projectUrl && (
            <a 
              href={item.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
        <p className="text-text-secondary text-sm mt-2 line-clamp-2">{item.description}</p>
      </div>
    </motion.div>
  );
};

export default Card;
