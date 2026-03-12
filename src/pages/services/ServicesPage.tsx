import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Services from '../../components/Services';

const ServicesPage = () => {
  return (
    <div className="app-container">
      <Header />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
