import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import BrandHealthCheck from './components/BrandHealthCheck';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-black text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BrandHealthCheck />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;