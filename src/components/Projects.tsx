import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { id: 1, title: 'Mcars', desc: 'Financing the Road to Ownership', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'BHND THE WORK', desc: 'Fashion Meets Function, Powered by Tech', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Saria Digitals', desc: 'Turning Knowledge Into Scalable Income', image: 'https://images.unsplash.com/photo-1553484771-047a44eee27b?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'HelmetPro', desc: 'Streetwear Meets System', image: 'https://images.unsplash.com/photo-1542362567-b055002b91f4?auto=format&fit=crop&q=80&w=800' }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="max-width-container">
        <div className="section-header">
          <div className="header-info">
            <h2 className="title-left">Our Projects</h2>
            <p className="desc-left">
              From startups to enterprise, we've launched platforms that transformed operations and accelerated sales.
            </p>
          </div>
          <a href="/projects.html" className="view-all-link">
            View All Projects <span className="arrow">→</span>
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="project-card"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="project-image"
              />
              <div className="project-overlay"></div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
