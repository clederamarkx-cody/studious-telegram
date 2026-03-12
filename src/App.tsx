import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Services from './components/Services';
import Projects from './components/Projects';
import Onboarding from './components/Onboarding';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Partners />
        <Services />
        <Projects />
        <Onboarding />
      </main>
      <Footer />
    </div>
  );
}

export default App;
