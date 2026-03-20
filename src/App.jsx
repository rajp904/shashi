import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Loader = () => (
  <div className="loader-wrapper">
    <div className="loader-logo">
      <div className="loader-initials">GD</div>
      <div className="loader-text">GENERAL DIAGNOSTICS</div>
      <div className="loader-bar">
        <div className="loader-bar-fill"></div>
      </div>
    </div>
  </div>
);

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <Loader />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
