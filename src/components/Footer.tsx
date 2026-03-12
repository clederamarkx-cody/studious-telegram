import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="max-width-container">
        <div className="footer-grid">
          <div className="footer-col-brand">
            <a href="/" className="logo-container">
              <div className="logo-box">
                <span className="logo-text">V</span>
              </div>
              <span className="brand-name">Vesta</span>
            </a>
            <p className="footer-tagline">
              Engineering the systems of tomorrow, <br />
              powering nine-figure founders today.
            </p>
          </div>
          
          <div className="footer-col">
            <h5 className="footer-title">Company</h5>
            <ul className="footer-links">
              <li><a href="/about.html">About Us</a></li>
              <li><a href="/projects.html">Our Work</a></li>
              <li><a href="/services.html">Services</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
             <h5 className="footer-title">Connect</h5>
             <ul className="footer-links">
               <li><a href="#">Twitter</a></li>
               <li><a href="#">LinkedIn</a></li>
               <li><a href="#">Contact</a></li>
             </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Vesta Engineering Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
