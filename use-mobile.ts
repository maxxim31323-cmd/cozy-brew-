'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, MapPin, Phone, Clock, Instagram, Facebook, Twitter, Mail, ArrowRight, Menu as MenuIcon, X } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = {
    Coffee: [
      { name: 'Espresso', price: '$3.50', desc: 'Single shot of our house blend' },
      { name: 'Cappuccino', price: '$4.50', desc: 'Classic with steamed milk foam' },
      { name: 'Flat White', price: '$4.25', desc: 'Velvety smooth micro-foam' },
      { name: 'Pour Over', price: '$5.00', desc: 'Single origin rotating selection' },
    ],
    Tea: [
      { name: 'Earl Grey', price: '$3.75', desc: 'Bergamot infused black tea' },
      { name: 'Matcha Latte', price: '$5.50', desc: 'Ceremonial grade green tea' },
      { name: 'Herbal Infusion', price: '$3.50', desc: 'Chamomile or Peppermint' },
    ],
    Snacks: [
      { name: 'Almond Croissant', price: '$4.50', desc: 'Butter flakey pastry' },
      { name: 'Avocado Toast', price: '$9.00', desc: 'Sourdough with chili flakes' },
      { name: 'Greek Yogurt Bowl', price: '$7.50', desc: 'Honey and house granola' },
    ]
  };

  return (
    <main className="min-h-screen bg-cream text-text-main font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-brown-dark text-cream shadow-md">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex justify-between items-center h-[70px]">
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="font-serif text-2xl font-bold italic">Korydallos Cozy Brew</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <nav className="flex gap-8">
                <a href="#hero" className="text-beige-dark hover:text-white transition-colors text-sm uppercase tracking-widest">Home</a>
                <a href="#menu" className="text-beige-dark hover:text-white transition-colors text-sm uppercase tracking-widest">Menu</a>
                <a href="#about" className="text-beige-dark hover:text-white transition-colors text-sm uppercase tracking-widest">About</a>
                <a href="#contact" className="text-beige-dark hover:text-white transition-colors text-sm uppercase tracking-widest">Contact</a>
              </nav>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-cream p-2"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-brown-dark border-t border-cream/10"
            >
              <div className="px-4 pt-2 pb-6 space-y-4 text-center">
                <a href="#hero" onClick={() => setIsMenuOpen(false)} className="block py-2 text-beige-dark uppercase tracking-widest">Home</a>
                <a href="#menu" onClick={() => setIsMenuOpen(false)} className="block py-2 text-beige-dark uppercase tracking-widest">Menu</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="block py-2 text-beige-dark uppercase tracking-widest">About</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block py-2 text-beige-dark uppercase tracking-widest">Contact</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-[70px]">
        <div className="grid md:grid-cols-2 bg-forest min-h-[350px]">
          <div className="p-10 md:p-16 flex flex-col justify-center text-cream">
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1]"
            >
              The Best Coffee in <br/>Korydallos.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8 opacity-90 text-lg"
            >
              Discover artisanal blends and a warm local community in the heart of our neighborhood.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <a 
                href="#menu" 
                className="inline-block bg-brown-dark text-cream px-8 py-4 uppercase font-bold text-sm tracking-widest rounded transition-transform hover:scale-105"
              >
                See Menu
              </a>
            </motion.div>
          </div>
          <div className="relative h-[300px] md:h-auto border-l-[8px] border-forest-dark overflow-hidden">
            <Image
              src="https://picsum.photos/seed/cozy-cafe/1200/800"
              alt="Cozy Cafe Interior"
              fill
              className="object-cover transition-transform duration-[10s] hover:scale-110"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brown-mid/20 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Main Grid: About, Menu, Contact */}
      <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-1 md:grid-cols-[1fr_1.2fr_1fr] gap-12 items-start">
        
        {/* About Section */}
        <motion.section id="about" {...fadeIn} className="space-y-6">
          <h2 className="font-serif text-2xl text-brown-dark border-b-2 border-forest pb-2">About Us</h2>
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-brown-mid">
              We are a family-owned corner shop dedicated to the craft of the perfect cup. From our ethically sourced beans to the precision in our pours, every detail is handled with passion for the Korydallos community.
            </p>
            {/* Map Placeholder */}
            <div className="rounded border border-gray-300 bg-gray-200 h-28 relative overflow-hidden flex items-center justify-center text-brown-mid text-xs font-bold">
              <span className="relative z-10 italic">Map: Korydallos, Athens</span>
              <Image src="https://picsum.photos/seed/athens-map/400/300?blur=2" alt="Map View" fill className="object-cover opacity-50" referrerPolicy="no-referrer" />
            </div>
          </div>
        </motion.section>

        {/* Menu Section */}
        <motion.section id="menu" {...fadeIn} className="space-y-6">
          <h2 className="font-serif text-2xl text-brown-dark border-b-2 border-forest pb-2">Digital Menu</h2>
          <div className="space-y-8">
            {Object.entries(menuItems).map(([category, items], catIdx) => (
              <div key={category} className="space-y-4">
                <h3 className="text-xs font-bold text-forest-dark uppercase tracking-widest">{category}</h3>
                <div className="space-y-3">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-end border-b border-dotted border-gray-400 pb-1 group cursor-default">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-brown-dark group-hover:text-forest transition-colors">{item.name}</span>
                        <span className="text-[10px] text-brown-mid opacity-70 group-hover:opacity-100 transition-opacity uppercase tracking-tighter">{item.desc}</span>
                      </div>
                      <span className="text-sm font-bold text-brown-dark min-w-[60px] text-right">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section id="contact" {...fadeIn} className="space-y-6">
          <h2 className="font-serif text-2xl text-brown-dark border-b-2 border-forest pb-2">Contact Us</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-beige-dark space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-brown-dark">
                <div className="w-10 h-10 bg-forest/10 rounded-full flex items-center justify-center text-forest">
                  <Phone size={20}/>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Call Us</p>
                  <p className="text-lg font-serif font-bold">+30 210 123 4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-brown-dark">
                <div className="w-10 h-10 bg-forest/10 rounded-full flex items-center justify-center text-forest">
                  <Clock size={20}/>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Opening Hours</p>
                  <p className="text-sm font-medium">Daily: 07:00 - 21:00</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-brown-dark">
                <div className="w-10 h-10 bg-forest/10 rounded-full flex items-center justify-center text-forest">
                  <MapPin size={20}/>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Visit Us</p>
                  <p className="text-sm font-medium">Agiou Georgiou 12, Korydallos</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-beige-dark">
              <p className="text-xs text-brown-mid leading-relaxed italic">
                Drop by for a warm welcome and the best brew in town. We look forward to seeing you!
              </p>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Gallery Section */}
      <section id="gallery" className="bg-beige-dark py-6">
        <div className="px-10 max-w-7xl mx-auto grid grid-cols-3 md:grid-cols-6 gap-3">
          {[
            { label: 'Barista', seed: 'barista-art' },
            { label: 'Latte Art', seed: 'latte' },
            { label: 'Interior', seed: 'shop-view' },
            { label: 'Beans', seed: 'coffee-beans' },
            { label: 'Pastries', seed: 'bakery' },
            { label: 'Exterior', seed: 'cafe-front' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="relative h-[90px] rounded-sm overflow-hidden shadow-sm group bg-gray-300"
            >
              <Image
                src={`https://picsum.photos/seed/${item.seed}/400/300`}
                alt={item.label}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-brown-dark/70 text-cream text-[10px] py-1 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown-dark text-beige-dark py-6 text-[11px] uppercase tracking-widest">
        <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>&copy; {new Date().getFullYear()} Korydallos Cozy Brew</div>
          <div className="hidden md:block">Open Daily: 07:00 - 21:00 | +30 210 123 4567</div>
          <div className="flex gap-4">
            <Facebook size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Instagram size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Twitter size={16} className="hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </main>
  );
}
