import React from 'react';

const partners = [
  'Airbnb', 'Linear', 'Mercury', 'Vercel', 'Stripe', 'Figma', 'OpenAI', 'Notion'
];

const Partners = () => {
  return (
    <section id="partners" className="partners-section">
      <div className="max-width-container">
        <div className="partners-header">
           <h4 className="partners-subtitle">Trusted by Industry Leaders</h4>
        </div>
        
        <div className="marquee-wrapper">
          <div className="marquee-content animate-marquee">
            {partners.concat(partners).map((partner, index) => (
              <span key={index} className="marquee-item">
                 {partner}
              </span>
            ))}
          </div>
          
          <div className="marquee-fade-left"></div>
          <div className="marquee-fade-right"></div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
