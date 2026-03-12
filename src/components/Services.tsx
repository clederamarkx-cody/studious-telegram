import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Database, Smartphone, ShoppingCart, Zap } from 'lucide-react';

const services = [
  { 
    title: 'Custom System Development', 
    desc: 'We build tailored software solutions from scratch, built around your unique business processes.',
    icon: <Database className="icon-blue" size={32} />
  },
  { 
    title: 'Admin Dashboards & CRM', 
    desc: 'Gain full control over your business with powerful dashboards and analytics.',
    icon: <Layout className="icon-indigo" size={32} />
  },
  { 
    title: 'Mobile & Web Apps', 
    desc: 'Sleek, scalable apps for iOS, Android, and web — fully custom and user-friendly.',
    icon: <Smartphone className="icon-purple" size={32} />
  },
  { 
    title: 'E-commerce Systems', 
    desc: 'Launch a fully functional store with seamless checkout and inventory management.',
    icon: <ShoppingCart className="icon-pink" size={32} />
  },
  { 
    title: 'Landing Pages & Funnels', 
    desc: 'Convert more leads with strategic, conversion-optimized landing pages.',
    icon: <Zap className="icon-orange" size={32} />
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="max-width-container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Our Services</h2>
          <p className="section-desc">
            Explore the full stack of what we build — from custom systems to full-scale automation.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="service-card"
            >
              <div className="service-icon-box">
                {service.icon}
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
