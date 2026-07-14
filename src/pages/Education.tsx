import React from 'react';
import contoh360 from '../assets/contoh360.png';

export default function Education() {
  const suggestions = [
    {
      id: 1,
      title: "KONSERVASI LAMPUUK",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4l213F0c4XZBakkKc4ZBvZJn1mYHN-X0gLCbGtQemy0vnDpIo8JzUPmz1b9hmAhDvTNn3p2KYot03k2D089JTt5B8IbVYth-wK7NpIIdLQMM6zR61EhZW-ZMj66FZrV4uQbgyJT6BLioE_bwiuw4e9FMAnxInPGjiMNOSLk9oo8Ovj1ZuaBdoY8HHe_vQmHK8RYVYSoYZ8kPdE276PuGQj4BfJ_V4F8sJHXI7BdRVdmgwLE3-L4g"
    },
    {
      id: 2,
      title: "KONSERVASI PAHAT",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTNzlT2xjN7jjWRneu9xV3KRuWYG-bJAZCm9W42lBt8mihV1dQdZbbikaHjrzu4UV8AoiLMhexkEzg6YIUCpVr2DGPt5wo4_u4ytHzCw1e1SyuZzx8VV9nlW10hngRH5Ix-AHGm5IPmoIrqShznSOaR_2HbzuIGVm861lr1PGN77hHYfBX1jmz-wlwSaUYkzy4dlSYpll5zsl_BZlzp8wnOkJ4g16g4ON5uqPersld6YsMVyL3yig"
    },
    {
      id: 3,
      title: "KONSERVASI KELAPA DUA",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoCgKi2OuVatEBWdFhUzC58RjgOdQ_KjYIQ60ueGFe_9VUQWJaOIeCXY6EeGopEqfcCOaBuJGFwr35hI6F9AcgNuMuLjTjr29R2Rtg6Cji5ySrpoq1FTP0JRNYWdJDNqjZaFkw7vLkVN4E_k-H545zzmdvsFgK4RQejUC6WeEB4FcmxW3x9kVlKB1Nmy_cqVyyG4U3n6WlpxkhiKulyiiuzKthIwZ1WDWfp2Y6hoMzBaD9Mnap10A"
    }
  ];

  const modules = [
    { id: 1, title: "Rehabilitasi Terumbu Karang", icon: "water", desc: "Metode transplantasi karang dengan teknologi biorock untuk mempercepat pertumbuhan terumbu karang di Sabang.", duration: "10 menit", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { id: 2, title: "Ekosistem Hutan Mangrove", icon: "forest", desc: "Pentingnya hutan bakau sebagai pemecah ombak alami dan tempat pemijahan biota laut pesisir.", duration: "8 menit", color: "bg-green-50 text-green-700 border-green-200" },
    { id: 3, title: "Konservasi Tukik & Penyu", icon: "pets", desc: "Langkah-langkah penyelamatan sarang penyu dari ancaman predator dan perubahan iklim global.", duration: "12 menit", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { id: 4, title: "Perikanan Berkelanjutan", icon: "phishing", desc: "Pengenalan alat tangkap ramah lingkungan yang mengurangi hasil tangkapan sampingan (bycatch) hingga 90%.", duration: "7 menit", color: "bg-teal-50 text-teal-700 border-teal-200" },
    { id: 5, title: "Dampak Sampah Plastik Laut", icon: "delete_sweep", desc: "Perjalanan sampah plastik dari daratan ke lautan dan dampaknya terhadap rantai makanan biota laut.", duration: "9 menit", color: "bg-red-50 text-red-700 border-red-200" },
    { id: 6, title: "Kearifan Lokal Panglima Laot", icon: "gavel", desc: "Sistem hukum adat maritim Aceh yang mengatur pemanfaatan sumber daya laut secara berkelanjutan.", duration: "6 menit", color: "bg-purple-50 text-purple-700 border-purple-200" },
  ];

  const facts = [
    { number: "7", label: "Kawasan Konservasi Perairan Daerah (KKPD)" },
    { number: "500+", label: "Spesies Karang Teridentifikasi" },
    { number: "15.402", label: "Tukik Dilepaskan Tahun Ini" },
    { number: "1.2 Ton", label: "Jaring Hantu Diangkat" },
  ];

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden min-h-screen">
      
      {/* 360 Virtual Tour Section with Local Image */}
      <div className="relative w-full h-[55vh] md:h-[65vh] bg-cover bg-center" style={{ backgroundImage: `url(${contoh360})` }}>
        {/* Top curved overlay */}
        <div className="absolute top-0 left-0 w-full z-10">
          <svg viewBox="0 0 1440 200" className="w-full h-auto drop-shadow-md" preserveAspectRatio="none">
            <path fill="#e3d9c1" d="M0,0 L1440,0 L1440,50 C960,200 480,200 0,50 Z" />
          </svg>
          <div className="absolute top-4 w-full text-center">
            <h1 className="font-display-lg text-4xl md:text-5xl font-bold text-black drop-shadow-sm">Virtual Tour</h1>
          </div>
        </div>

        {/* 360 indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] cursor-pointer hover:scale-110 transition-transform z-10">
          <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,40 C10,60 110,60 110,40" stroke="black" strokeWidth="4" strokeLinecap="round" />
            <path d="M110,40 L100,50 M110,40 L120,50" stroke="black" strokeWidth="4" strokeLinecap="round" />
            <text x="60" y="38" fontFamily="Arial, sans-serif" fontSize="36" fontWeight="bold" fill="black" textAnchor="middle">360&deg;</text>
          </svg>
        </div>
        
        <div className="absolute bottom-0 w-full h-1 bg-blue-500 shadow-[0_0_10px_#3b82f6] z-10"></div>
      </div>

      {/* Suggestion Section */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="flex justify-center mb-10">
            <button className="bg-secondary text-white px-8 py-2.5 rounded-full font-label-lg shadow-lg hover:bg-secondary/90 transition-colors font-bold text-sm">
              Suggestion For you
            </button>
          </div>

          <div className="relative">
            <button className="hidden md:flex absolute left-[-40px] top-1/2 -translate-y-1/2 w-10 h-14 bg-white/60 hover:bg-white text-primary items-center justify-center rounded-lg backdrop-blur-sm transition-colors z-10 shadow-md">
              <span className="material-symbols-outlined font-bold">chevron_left</span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {suggestions.map((item) => (
                <div key={item.id} className="group bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-[0_8px_32px_rgba(0,65,106,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col">
                  <div className="h-48 w-full bg-slate-100 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 text-center flex-grow flex flex-col">
                    <h3 className="font-headline-md text-sm text-primary font-bold mb-6 uppercase tracking-tight">{item.title}</h3>
                    <div className="mt-auto space-y-3">
                      <button className="w-full py-2.5 bg-primary text-white rounded-lg font-label-lg text-xs hover:bg-primary-container transition-colors font-bold">
                        Get Started
                      </button>
                      <button className="w-full py-2.5 border border-secondary text-secondary rounded-lg font-label-lg text-xs hover:bg-secondary hover:text-white transition-all font-bold">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="hidden md:flex absolute right-[-40px] top-1/2 -translate-y-1/2 w-10 h-14 bg-white/60 hover:bg-white text-primary items-center justify-center rounded-lg backdrop-blur-sm transition-colors z-10 shadow-md">
              <span className="material-symbols-outlined font-bold">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      {/* Fun Facts Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-10">
            <span className="font-label-lg text-secondary-fixed tracking-widest uppercase font-bold text-xs">Tahukah Kamu?</span>
            <h2 className="font-headline-lg text-3xl font-bold mt-2 text-white">Fakta Laut Aceh</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {facts.map((f, i) => (
              <div key={i} className="text-center p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold text-secondary-fixed mb-2">{f.number}</div>
                <div className="text-xs text-primary-fixed-dim font-medium">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Modules */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="border-b border-outline-variant/30 pb-4 mb-12">
            <span className="font-label-lg text-secondary tracking-widest uppercase font-bold text-xs">Coastal Knowledge</span>
            <h2 className="font-headline-lg text-3xl text-primary font-bold mt-2">Materi Pembelajaran Maritim</h2>
            <p className="text-on-surface-variant text-sm mt-1">Tingkatkan pemahaman Anda mengenai kelestarian ekosistem laut melalui modul-modul berikut.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod) => (
              <div key={mod.id} className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.06)] border border-outline-variant/20 hover:-translate-y-2 transition-all duration-300 flex flex-col">
                <div className="p-6 flex-grow flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl ${mod.color} border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-2xl">{mod.icon}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-bold text-on-surface-variant">{mod.duration}</span>
                  </div>
                  <h3 className="font-headline-md text-lg text-primary font-bold mb-2 group-hover:text-secondary transition-colors">
                    {mod.title}
                  </h3>
                  <p className="font-body-md text-on-surface-variant text-sm flex-grow leading-relaxed">
                    {mod.desc}
                  </p>
                  <button className="mt-4 w-full py-3 border border-secondary text-secondary rounded-lg font-label-lg font-bold hover:bg-secondary hover:text-white transition-all text-xs">
                    Mulai Belajar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
