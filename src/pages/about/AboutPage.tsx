import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const AboutPage = () => {
  return (
    <div className="app-container">
      <Header />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
         <section className="about-content-section">
          <div className="max-width-container">
            <h1 className="title-left">About Vesta</h1>
            <p className="desc-left">
              Vesta is an elite engineering group dedicated to scaling founder-led businesses.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
