import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-gradient-orb"></div>
      
      <div className="max-width-container hero-container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <div className="badge">
             <span className="badge-dot"></span>
             Engineered for Scale
          </div>
          
          <h1 className="hero-title">
            Build a System <br />
            That <span className="text-glow">Doesn't Break</span>
          </h1>
          
          <p className="hero-subtitle">
            From chaos to 9-figure growth. We engineer business systems 
            that allow founders to scale with clarity.
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn-primary btn-large">
              Scale Me Up <ArrowRight size={20} />
            </a>
            <a href="/projects.html" className="btn-secondary">
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
