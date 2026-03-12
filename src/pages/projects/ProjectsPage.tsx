import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Projects from '../../components/Projects';

const ProjectsPage = () => {
  return (
    <div className="app-container">
      <Header />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectsPage;
