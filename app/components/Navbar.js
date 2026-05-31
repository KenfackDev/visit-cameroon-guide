'use client' 
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  // State 1: Tracks if the mobile drawer is expanded open
  const [menuOpen, setMenuOpen] = useState(false);
  
  // State 2: Tracks the active interface translation selection ('en' or 'fr')
  const [lang, setLang] = useState('en');

  // Multi-Language Menu Configuration Arrays
  const menuItems = [
    { label: { en: "Home", fr: "Accueil" }, href: "/" },
    { label: { en: "Destinations", fr: "Destinations" }, href: "/destinations" },
    { label: { en: "Travel Guide", fr: "Guide de Voyage" }, href: "/guide" },
    { label: { en: "Contact Us", fr: "Contactez-Nous" }, href: "#booking-form" },
  ];

  // Language Toggle Button Text Helpers
  const ctaText = { en: "Inquire Now", fr: "Réserver" };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-brand-yellow/20 px-6 py-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* 1. BRAND LOGO AREA */}
        <Link href="/" className="flex items-center gap-2.5 group transition-transform active:scale-95">
          <div className="w-8 h-8 rounded-lg bg-brand-green flex items-center justify-center font-bold text-brand-yellow text-xs shadow-sm transition-transform duration-300 group-hover:rotate-[5deg]">
            VCG
          </div>
          <span className="font-sans text-xl font-extrabold tracking-tight text-brand-charcoal">
            <span className="text-brand-green">Vis</span>Cam<span className="text-brand-green">Guide</span>
          </span>
        </Link>

        {/* 2. DESKTOP LINKS LAYOUT (Hidden on mobile phones, flies in on Medium screens) */}
        <div className="hidden md:flex items-center gap-6">
          {menuItems.map((item, index) => (
            <Link 
              key={index}
              href={item.href} 
              className="text-sm font-semibold text-brand-charcoal/80 hover:text-brand-green transition-colors"
            >
              {item.label[lang]}
            </Link>
          ))}

          {/* Inline Language Selector Button Element */}
          <button 
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            className="text-xs font-bold px-2 py-1 rounded border border-brand-charcoal/10 hover:border-brand-green text-brand-charcoal/70 hover:text-brand-green transition-all"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>

          <a 
            href="#booking-form" 
            className="text-xs font-bold uppercase tracking-wider bg-brand-green hover:bg-[#00614A] text-white px-4 py-2.5 rounded-xl shadow-sm transition-colors duration-200"
          >
            {ctaText[lang]}
          </a>
        </div>

         {/* 3. MOBILE INTERACTION TRIGGER BUTTON (Three Lines Hamburger Icon) */}
<div className="flex items-center gap-4 md:hidden">
  {/* Language toggle placed out on mobile for quick visibility access */}
  <button 
    onTouchStart={(e) => { e.preventDefault(); setLang(lang === 'en' ? 'fr' : 'en'); }}
    onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
    className="text-xs font-bold px-2 py-1 rounded border border-brand-charcoal/10 text-brand-charcoal/70 active:bg-brand-sage-light"
  >
    {lang === 'en' ? 'FR' : 'EN'}
  </button>
  
  <button 
    onTouchStart={(e) => { e.preventDefault(); setMenuOpen(!menuOpen); }}
    onClick={() => setMenuOpen(!menuOpen)}
    className="text-brand-charcoal focus:outline-none p-1 min-w-11 min-h-11 flex items-center justify-center"
    aria-label="Toggle Menu"
  >
    {menuOpen ? (
      // Modern 'X' Close Cross Graphic Icon
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
    ) : (
      // Modern 3 Horizontal Lines Hamburger Menu Icon
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
    )}
  </button>
</div>

      </div>

      {/* 4. EXPANDABLE RESPONSIVE MOBILE DRAWER MENU PANEL */}
      {menuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-brand-charcoal/5 flex flex-col gap-4 bg-white rounded-xl p-4 shadow-xl shadow-brand-charcoal/5 animate-fadeIn">
          {menuItems.map((item, index) => (
            <Link 
              key={index}
              href={item.href} 
              onClick={() => setMenuOpen(false)} // Closes panel instantly upon navigation route changes
              className="text-base font-medium text-brand-charcoal/90 hover:text-brand-green py-1 transition-colors"
            >
              {item.label[lang]}
            </Link>
          ))}
          <a 
            href="#booking-form"
            onClick={() => setMenuOpen(false)}
            className="text-center text-sm font-bold uppercase bg-brand-green text-white py-3 rounded-xl shadow-sm mt-2"
          >
            {ctaText[lang]}
          </a>
        </div>
      )}
    </nav>
  );
}