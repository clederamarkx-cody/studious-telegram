import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageSquare, PenTool, Cpu, Rocket } from 'lucide-react';

const steps = [
  { 
    id: '01', 
    title: 'Connect', 
    desc: 'We start with a deep dive into your current business systems and goals.',
    icon: <MessageSquare size={24} />
  },
  { 
    id: '02', 
    title: 'Audit', 
    desc: 'Identification of bottlenecks and high-leverage automation opportunities.',
    icon: <Search size={24} />
  },
  { 
    id: '03', 
    title: 'Design', 
    desc: 'Crafting a bespoke system architecture engineered for your specific scale.',
    icon: <PenTool size={24} />
  },
  { 
    id: '04', 
    title: 'Engineer', 
    desc: 'Our team builds and integrates the tools, custom scripts, and workflows.',
    icon: <Cpu size={24} />
  },
  { 
    id: '05', 
    title: 'Thrive', 
    desc: 'Launch and institutionalize the systems for hands-off growth.',
    icon: <Rocket size={24} />
  }
];

const Onboarding = () => {
  return (
    <section id="onboarding" className="onboarding-section">
      <div className="max-width-container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Our Onboarding Process</h2>
          <p className="section-desc">
            A systematic approach to transforming your operations in 5 clear stages.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-dot">
                <div className="dot-inner">
                  {step.icon}
                </div>
              </div>
              
              <div className="timeline-card">
                <div className="card-header">
                  <span className="step-tag">Step {step.id}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Onboarding;
