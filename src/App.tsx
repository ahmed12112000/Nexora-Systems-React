import { useState } from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Services from './sections/Services';
import ServiceDetail from './sections/ServiceDetail';
import About from './sections/About';
import Results from './sections/Results';
import Testimonials from './sections/Testimonials';
import Method from './sections/Method';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import type { Service } from './sections/Services';

function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div className="min-h-screen bg-[#05060B] text-[#F4F6FF]">
      <Header />
      <main>
        <Hero />
        <Services onServiceClick={setSelectedService} />
        <About />
        <Results />
        <Testimonials />
        <Method />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      
      {/* Service Detail Modal */}
      {selectedService && (
        <ServiceDetail 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />
      )}
    </div>
  );
}

export default App;
