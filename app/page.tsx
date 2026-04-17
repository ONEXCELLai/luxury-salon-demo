'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Popup එකේ පෙන්වන්න ඕනේ දත්ත ටික (Service Details)
type ServiceInfo = {
  title: string;
  price: string;
  duration: string;
  description: string;
  benefits: string[];
};

const serviceDetails: Record<string, ServiceInfo> = {
  hair: {
    title: "HAIR DESIGN",
    price: "From $150",
    duration: "1.5 - 2 Hours",
    description: "Experience a transformative hair design session. Our master stylists analyze your facial structure and lifestyle to create a bespoke cut and color. We use only premium organic styling products to ensure your hair remains healthy, vibrant, and perfectly styled.",
    benefits: ["Bespoke Consultation", "Organic Color Treatments", "Precision Cutting"]
  },
  spa: {
    title: "SPA & RELAX",
    price: "From $250",
    duration: "2 - 3 Hours",
    description: "Immerse yourself in ultimate tranquility. Our signature spa treatments are designed to detoxify your body and calm your mind. Enjoy deep tissue massages, aromatherapy, and holistic skin treatments in a serene, candle-lit environment.",
    benefits: ["Hot Stone Therapy", "Aromatherapy Massage", "Deep Skin Cleansing"]
  },
  bridal: {
    title: "BRIDAL LUXURY",
    price: "From $600",
    duration: "Half-Day Experience",
    description: "Your special day deserves nothing but perfection. Our comprehensive bridal luxury package includes premium airbrush makeup, intricate hair styling, and pre-wedding rejuvenation spa therapies to ensure you look and feel absolutely radiant.",
    benefits: ["Pre-wedding Trial", "Airbrush Makeup", "Relaxation Facial"]
  }
};

export default function LuxurySalonLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Popup එක සඳහා State එක (null නම් popup එක වැහිලා, නමක් තිබ්බොත් open වෙලා)
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Scroll කිරීමේදී Navbar එකේ පෙනුම වෙනස් කිරීම සඳහා
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#121212] text-gray-200 font-sans selection:bg-[#D4AF37] selection:text-[#121212] overflow-x-hidden">
      
      {/* Background Lighting Effect: Subtle Radial Glow */}
      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-[#D4AF37] opacity-10 blur-[150px] pointer-events-none rounded-full z-0" />

      {/* --- NAVBAR SECTION --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl rounded-2xl px-8 py-4 flex items-center justify-between">
            <div className="text-2xl font-light tracking-widest text-white">
              AURA<span className="text-[#D4AF37]">.</span>
            </div>
            <div className="hidden md:flex gap-10 text-xs uppercase tracking-widest text-gray-300">
              <Link href="#services" className="hover:text-[#D4AF37] transition-colors duration-300">Services</Link>
              <Link href="#experience" className="hover:text-[#D4AF37] transition-colors duration-300">Experience</Link>
              <Link href="#about" className="hover:text-[#D4AF37] transition-colors duration-300">About</Link>
            </div>
            <Link href="#booking" className="bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#121212] transition-all duration-300 px-6 py-2 uppercase tracking-widest text-xs rounded-none text-center inline-block">
              Book Now
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 px-6 z-10">
        <div className="absolute inset-0 z-[-1] opacity-20 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 z-[-1] bg-linear-to-b from-transparent to-[#121212]"></div>

        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 block">
            Experience Ultimate Relaxation
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-8 leading-tight tracking-wide">
            Redefining <span className="italic font-serif text-[#D4AF37]">Luxury</span> <br/> & Wellness
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mb-12 font-light leading-relaxed tracking-wide">
            Step into a sanctuary of elegance. Our high-end treatments and bespoke services are tailored to elevate your beauty and rejuvenate your soul.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <Link href="#booking" className="bg-[#D4AF37] text-[#121212] hover:bg-white hover:text-[#121212] transition-all duration-300 px-10 py-4 uppercase tracking-widest text-xs font-semibold rounded-none text-center">
              Book Appointment
            </Link>
            <Link href="#services" className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl text-white hover:border-[#D4AF37]/80 transition-all duration-300 px-10 py-4 uppercase tracking-widest text-xs rounded-none text-center">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* --- SERVICES & PRICING SECTION --- */}
      <section id="services" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-semibold block mb-4">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-light text-white tracking-wide">
              Signature <span className="italic font-serif text-[#D4AF37]">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Hair Styling */}
            <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl rounded-2xl p-10 hover:-translate-y-2 transition-transform duration-500 group">
              <h3 className="text-2xl text-white font-light mb-4 tracking-widest group-hover:text-[#D4AF37] transition-colors duration-300">HAIR DESIGN</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
                Bespoke cutting, coloring, and styling tailored to your unique facial structure and lifestyle for a flawless look.
              </p>
              <div className="flex justify-between items-center border-t border-[#D4AF37]/10 pt-6">
                <span className="text-[#D4AF37] font-medium text-lg tracking-wide">From $150</span>
                <button onClick={() => setSelectedService('hair')} className="text-[10px] uppercase tracking-widest text-white hover:text-[#D4AF37] transition-colors duration-300">
                  Explore ➔
                </button>
              </div>
            </div>

            {/* Card 2: Spa */}
            <div className="bg-black/40 backdrop-blur-md border border-[#D4AF37]/50 shadow-2xl rounded-2xl p-10 hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#D4AF37] text-[#121212] text-[9px] font-bold uppercase tracking-widest py-1.5 px-4 rounded-bl-xl">Most Popular</div>
              <h3 className="text-2xl text-white font-light mb-4 tracking-widest group-hover:text-[#D4AF37] transition-colors duration-300">SPA & RELAX</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
                Immerse yourself in ultimate tranquility with our signature massages, aromatherapy, and holistic skin treatments.
              </p>
              <div className="flex justify-between items-center border-t border-[#D4AF37]/10 pt-6">
                <span className="text-[#D4AF37] font-medium text-lg tracking-wide">From $250</span>
                <button onClick={() => setSelectedService('spa')} className="text-[10px] uppercase tracking-widest text-white hover:text-[#D4AF37] transition-colors duration-300">
                  Explore ➔
                </button>
              </div>
            </div>

            {/* Card 3: Bridal */}
            <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl rounded-2xl p-10 hover:-translate-y-2 transition-transform duration-500 group">
              <h3 className="text-2xl text-white font-light mb-4 tracking-widest group-hover:text-[#D4AF37] transition-colors duration-300">BRIDAL LUXURY</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
                Comprehensive bridal packages including premium makeup, hair styling, and pre-wedding rejuvenation spa therapies.
              </p>
              <div className="flex justify-between items-center border-t border-[#D4AF37]/10 pt-6">
                <span className="text-[#D4AF37] font-medium text-lg tracking-wide">From $600</span>
                <button onClick={() => setSelectedService('bridal')} className="text-[10px] uppercase tracking-widest text-white hover:text-[#D4AF37] transition-colors duration-300">
                  Explore ➔
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE & ABOUT SECTION --- */}
      <section id="experience" className="py-24 relative z-10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-125 w-full bg-black/30 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl rounded-3xl overflow-hidden group">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
             <div className="absolute inset-0 bg-linear-to-t from-[#121212] to-transparent"></div>
             <div className="absolute bottom-8 left-8">
               <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-semibold">Since 2010</span>
             </div>
          </div>
          <div id="about">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-semibold block mb-4">Our Philosophy</span>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-wide mb-8">
              The Art of <span className="italic font-serif text-[#D4AF37]">Wellbeing</span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-6 tracking-wide text-sm">
              At AURA, we believe that true beauty radiates from within. Our sanctuary is designed to offer a transformative experience that goes beyond traditional salon services. 
            </p>
            <p className="text-gray-400 font-light leading-relaxed mb-10 tracking-wide text-sm">
              Every detail, from the ambient lighting to the premium organic products we use, is carefully curated to soothe your senses and elevate your spirit. We don&apos;t just treat your hair or skin; we care for your overall wellbeing.
            </p>
            <div className="text-white font-serif italic text-2xl">
              Elena <span className="text-[#D4AF37]">&</span> Sophia
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-2">Founders & Master Stylists</div>
          </div>
        </div>
      </section>

      {/* --- BOOKING SECTION --- */}
      <section id="booking" className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/20 shadow-2xl rounded-3xl p-10 md:p-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-white tracking-wide mb-4">
                Reserve Your <span className="italic font-serif text-[#D4AF37]">Experience</span>
              </h2>
              <p className="text-gray-400 font-light text-sm tracking-wide">
                Select your preferred service and time. We will contact you to confirm the appointment.
              </p>
            </div>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] mb-2 font-semibold">Full Name</label>
                  <input type="text" placeholder="E.g. Samantha Silva" className="w-full bg-transparent border-b border-gray-600 focus:border-[#D4AF37] text-white py-2 outline-none transition-colors duration-300 font-light text-sm placeholder-gray-600"/>
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] mb-2 font-semibold">Select Service</label>
                  <select className="w-full bg-transparent border-b border-gray-600 focus:border-[#D4AF37] text-white py-2 outline-none transition-colors duration-300 font-light text-sm appearance-none cursor-pointer">
                    <option value="" className="bg-[#121212]">Choose a service...</option>
                    <option value="hair" className="bg-[#121212]">Hair Design</option>
                    <option value="spa" className="bg-[#121212]">Spa & Relax</option>
                    <option value="bridal" className="bg-[#121212]">Bridal Luxury</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] mb-2 font-semibold">Preferred Date</label>
                  <input type="date" style={{ colorScheme: 'dark' }} className="w-full bg-transparent border-b border-gray-600 focus:border-[#D4AF37] text-white py-2 outline-none transition-colors duration-300 font-light text-sm cursor-pointer"/>
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] mb-2 font-semibold">Preferred Time</label>
                  <input type="time" style={{ colorScheme: 'dark' }} className="w-full bg-transparent border-b border-gray-600 focus:border-[#D4AF37] text-white py-2 outline-none transition-colors duration-300 font-light text-sm cursor-pointer"/>
                </div>
              </div>
              <div className="pt-8 text-center flex justify-center">
                <button type="submit" className="bg-[#D4AF37] text-[#121212] hover:bg-white hover:text-[#121212] transition-all duration-300 px-12 py-4 uppercase tracking-widest text-xs font-bold rounded-none w-full md:w-auto">
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* --- FOOTER SECTION --- */}
      <footer className="relative z-10 pt-16 pb-8 border-t border-[#D4AF37]/20 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-[#D4AF37]/10 pb-12">
            <div className="md:col-span-2">
              <div className="text-3xl font-light tracking-widest text-white mb-6">
                AURA<span className="text-[#D4AF37]">.</span>
              </div>
              <p className="text-gray-400 font-light text-sm leading-relaxed max-w-sm tracking-wide">
                Redefining luxury wellness and beauty. Experience the ultimate sanctuary where elegance meets exceptional care.
              </p>
            </div>
            <div>
              <h4 className="text-[#D4AF37] text-[10px] uppercase tracking-widest font-semibold mb-6">Explore</h4>
              <ul className="space-y-4 text-sm font-light text-gray-300">
                <li><a href="#services" className="hover:text-[#D4AF37] transition-colors duration-300">Our Services</a></li>
                <li><a href="#experience" className="hover:text-[#D4AF37] transition-colors duration-300">The Experience</a></li>
                <li><a href="#booking" className="hover:text-[#D4AF37] transition-colors duration-300">Book Appointment</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#D4AF37] text-[10px] uppercase tracking-widest font-semibold mb-6">Contact</h4>
              <ul className="space-y-4 text-sm font-light text-gray-300">
                <li>123 Luxury Avenue, Suite 100</li>
                <li>New York, NY 10001</li>
                <li><a href="tel:+1234567890" className="hover:text-[#D4AF37] transition-colors duration-300">+1 (234) 567-890</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-gray-500 tracking-wider">
            <p>&copy; {new Date().getFullYear()} AURA Salon & Spa. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#D4AF37] transition-colors duration-300 uppercase tracking-widest">Instagram</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors duration-300 uppercase tracking-widest">Facebook</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- SERVICE DETAILS POPUP (MODAL) --- */}
      {selectedService && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop Blur (Clicking this closes the modal) */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
            onClick={() => setSelectedService(null)}
          ></div>
          
          {/* Modal Content Box */}
          <div className="relative bg-[#121212]/90 backdrop-blur-2xl border border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)] rounded-3xl max-w-2xl w-full p-8 md:p-12 z-10 animate-in fade-in zoom-in duration-300">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            {/* Content */}
            <div>
              <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] font-semibold block mb-2">Service Details</span>
              <h3 className="text-3xl font-light text-white tracking-widest mb-2">{serviceDetails[selectedService].title}</h3>
              <div className="flex gap-4 items-center mb-8 border-b border-gray-800 pb-6">
                <span className="text-[#D4AF37] font-medium tracking-wide">{serviceDetails[selectedService].price}</span>
                <span className="text-gray-600 text-sm">•</span>
                <span className="text-gray-400 text-sm font-light">{serviceDetails[selectedService].duration}</span>
              </div>
              
              <p className="text-gray-300 font-light leading-relaxed mb-8 tracking-wide text-sm">
                {serviceDetails[selectedService].description}
              </p>

              <div className="mb-10">
                <h4 className="text-white text-xs uppercase tracking-widest mb-4">Key Benefits</h4>
                <ul className="space-y-3">
                  {serviceDetails[selectedService].benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-center text-gray-400 text-sm font-light">
                      <span className="text-[#D4AF37] mr-3">✔</span> {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button inside Modal */}
              <button 
                onClick={() => {
                  setSelectedService(null); // Close modal
                  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }); // Scroll to booking
                }}
                className="w-full bg-[#D4AF37] text-[#121212] hover:bg-white hover:text-[#121212] transition-all duration-300 py-4 uppercase tracking-widest text-xs font-bold rounded-none"
              >
                Proceed to Booking
              </button>

            </div>
          </div>
        </div>
      )}

    </main>
  );
}