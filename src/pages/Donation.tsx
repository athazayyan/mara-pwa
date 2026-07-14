import React from 'react';

export default function Donation() {
  const campaigns = [
    { title: "Turtle Nesting Sanctuary", org: "LSM Penyu Lestari", raised: 45000000, target: 60000000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoCgKi2OuVatEBWdFhUzC58RjgOdQ_KjYIQ60ueGFe_9VUQWJaOIeCXY6EeGopEqfcCOaBuJGFwr35hI6F9AcgNuMuLjTjr29R2Rtg6Cji5ySrpoq1FTP0JRNYWdJDNqjZaFkw7vLkVN4E_k-H545zzmdvsFgK4RQejUC6WeEB4FcmxW3x9kVlKB1Nmy_cqVyyG4U3n6WlpxkhiKulyiiuzKthIwZ1WDWfp2Y6hoMzBaD9Mnap10A", desc: "Protect critical nesting sites at Panga Beach from poaching and environmental erosion." },
    { title: "Banda Aceh Mangroves", org: "Komunitas Pesisir Aceh", raised: 81000000, target: 90000000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgwRcmkrt84bluex-uLVU8Y4e9AlZIf4abOy3opoev1_hlDXdXDkuLvimE8dNaRj21TbD-CLw7DEOiqI0YSiUv1hmdO7vnoAGqOJv6LoCM_czTwEP6XWrJ-clXOj75wDqnZOzGce24Liuwua2CaKKEY8-t1bgFEf5iOFrukl1G8nh-ey7tdqj8O-16TqoBl27WQuxo2uwMfqCDoIxj3rx_9ekASdeyGw0c3J_CzUvvN-9SKhlbG9s", desc: "Restoring the vital bio-shield protecting coastal communities from rising sea levels." },
    { title: "Ghost Net Retrieval", org: "Sabang Divers", raised: 12500000, target: 25000000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsYp9hLIGeJYxB5mT9XlegZAFwfwtV8NWy4aROcNAROUi3LKxSfk4y_QY7eH2Vm1vMB6Xp8G8oNNdlGsRtb9u99ft6xVjjG3-kP4eqAZknkmp42FC76WjUVr1q-hDjOlWL7MeM6RBvdFtN6wYAgaJAFG-QwL3Nm-7Hs4ouIJNIco0mb_lAR-S0Z2UhAi9Cjf98rK4Rr2EB9zODMK27Rc5QCem_BFIbdidcRberUUFC2QVb7FS0874", desc: "Removing abandoned fishing gear that traps marine life across the Sabang coastline." }
  ];

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden min-h-screen">
      {/* Header Banner */}
      <section className="relative py-20 bg-primary text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBoCgKi2OuVatEBWdFhUzC58RjgOdQ_KjYIQ60ueGFe_9VUQWJaOIeCXY6EeGopEqfcCOaBuJGFwr35hI6F9AcgNuMuLjTjr29R2Rtg6Cji5ySrpoq1FTP0JRNYWdJDNqjZaFkw7vLkVN4E_k-H545zzmdvsFgK4RQejUC6WeEB4FcmxW3x9kVlKB1Nmy_cqVyyG4U3n6WlpxkhiKulyiiuzKthIwZ1WDWfp2Y6hoMzBaD9Mnap10A')" }}></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <span className="font-label-lg text-secondary-fixed tracking-widest uppercase bg-secondary-fixed/15 px-4 py-1.5 rounded-full mb-6 inline-block font-bold text-xs">Dampak Nyata</span>
          <h1 className="font-display-lg text-4xl md:text-5xl font-bold mb-4">Donasi & Adopsi Simbolis</h1>
          <p className="font-body-lg text-primary-fixed-dim text-lg">Dukung LSM Maritim lokal melalui donasi langsung atau ikuti program adopsi simbolis satwa dan terumbu karang.</p>
        </div>
      </section>

      {/* Campaigns Listing */}
      <main className="max-w-7xl mx-auto px-6 md:px-margin-desktop py-20">
        <div className="mb-20">
          <div className="border-b border-outline-variant/30 pb-4 mb-10">
            <h2 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold">Kampanye Aktif</h2>
            <p className="text-on-surface-variant text-sm mt-1">Setiap kontribusi Anda diverifikasi secara transparan.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {campaigns.map((camp, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.06)] border border-outline-variant/20 hover:-translate-y-2 transition-transform duration-300 flex flex-col">
                <div className="h-56 relative bg-slate-100 overflow-hidden">
                  <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${camp.image}')` }}></div>
                  <div className="absolute top-4 left-4 bg-tertiary text-white px-3 py-1 rounded-full font-label-sm text-[10px] font-bold">VERIFIED NGO</div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="font-label-sm text-secondary mb-2 flex items-center gap-1 font-bold text-xs">
                    <span className="material-symbols-outlined text-[16px]">verified</span>{camp.org}
                  </div>
                  <h3 className="font-headline-md text-xl text-primary font-bold mb-2 leading-tight">{camp.title}</h3>
                  <p className="font-body-md text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">{camp.desc}</p>
                  <div className="mt-auto space-y-4">
                    <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                      <div className="bg-secondary h-full relative" style={{ width: `${(camp.raised / camp.target) * 100}%` }}></div>
                    </div>
                    <div className="flex justify-between font-label-sm text-xs font-bold">
                      <span className="text-on-surface-variant">{Math.round((camp.raised / camp.target) * 100)}% Terkumpul</span>
                      <span className="text-primary">Rp {camp.raised.toLocaleString('id-ID')} / {camp.target / 1000000}M</span>
                    </div>
                    <button className="w-full py-3 bg-primary text-white rounded-lg font-label-lg hover:bg-primary-container transition-colors font-bold text-sm">Donasi Sekarang</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ====== ADOPSI TUKIK (BABY TURTLE) ====== */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-[#e0f4ff] via-white to-[#cfe5ff] rounded-3xl p-8 md:p-12 relative overflow-hidden border-2 border-primary-fixed/30 shadow-lg">
            <div className="absolute top-[-30px] right-[-30px] text-[180px] opacity-5 rotate-12 select-none">🐢</div>
            <div className="absolute bottom-[-20px] left-[10%] text-[120px] opacity-5 -rotate-6 select-none">🐢</div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined text-white text-3xl">pets</span>
                  </div>
                  <div>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-label-sm text-[10px] font-bold uppercase tracking-wider">Adopsi Digital</span>
                    <h2 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold">Adopsi Tukik (Baby Turtle) 🐢</h2>
                  </div>
                </div>
                <p className="font-body-lg text-on-surface-variant text-base mb-6 max-w-2xl leading-relaxed">
                  Jadilah orang tua asuh digital untuk seekor tukik! Dengan <strong className="text-primary">Rp 50.000</strong>, Anda mendapatkan <strong>sertifikat digital NFT</strong> dengan nama tukik pilihan Anda, update foto pelepasliaran, dan pelacakan GPS selama 6 bulan.
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-secondary text-lg">verified</span>
                    <span className="text-xs font-bold text-on-surface">Sertifikat NFT</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-secondary text-lg">photo_camera</span>
                    <span className="text-xs font-bold text-on-surface">Foto Update</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-secondary text-lg">my_location</span>
                    <span className="text-xs font-bold text-on-surface">GPS Tracking</span>
                  </div>
                </div>
                <button className="px-8 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-all shadow-lg text-sm flex items-center gap-2 group">
                  <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">pets</span>
                  Adopsi Tukik Sekarang — Rp 50.000
                </button>
              </div>
              <div className="flex-shrink-0 w-48 h-48 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center border-2 border-primary/10 p-4">
                <span className="text-7xl mb-2">🐢</span>
                <span className="font-bold text-primary text-sm">Baby Turtle</span>
                <span className="text-xs text-on-surface-variant">1,204 Diadopsi</span>
              </div>
            </div>
          </div>
        </div>

        {/* ====== ADOPSI MANGROVE ====== */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-[#e8f5e0] via-white to-[#bcf37f]/20 rounded-3xl p-8 md:p-12 relative overflow-hidden border-2 border-tertiary-fixed/30 shadow-lg">
            <div className="absolute top-[-20px] right-[5%] text-[160px] opacity-5 rotate-12 select-none">🌿</div>
            <div className="absolute bottom-[-30px] left-[-20px] text-[140px] opacity-5 -rotate-12 select-none">🌱</div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-shrink-0 w-48 h-48 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center border-2 border-tertiary/10 p-4 order-2 lg:order-1">
                <span className="text-7xl mb-2">🌿</span>
                <span className="font-bold text-tertiary text-sm">Mangrove Sapling</span>
                <span className="text-xs text-on-surface-variant">3,500+ Ditanam</span>
              </div>
              <div className="flex-grow order-1 lg:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 bg-tertiary rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined text-white text-3xl">nature</span>
                  </div>
                  <div>
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary rounded-full font-label-sm text-[10px] font-bold uppercase tracking-wider">Tanam & Rawat</span>
                    <h2 className="font-headline-lg text-2xl md:text-3xl text-tertiary font-bold">Adopsi Mangrove 🌿</h2>
                  </div>
                </div>
                <p className="font-body-lg text-on-surface-variant text-base mb-6 max-w-2xl leading-relaxed">
                  Tanam bibit mangrove atas nama Anda! Dengan <strong className="text-tertiary">Rp 25.000</strong> per bibit, Anda mendapat <strong>sertifikat digital</strong>, koordinat GPS tanaman Anda, dan laporan pertumbuhan setiap 3 bulan.
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-tertiary text-lg">eco</span>
                    <span className="text-xs font-bold text-on-surface">Sertifikat Digital</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-tertiary text-lg">satellite_alt</span>
                    <span className="text-xs font-bold text-on-surface">Koordinat GPS</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-outline-variant/30 shadow-sm">
                    <span className="material-symbols-outlined text-tertiary text-lg">monitoring</span>
                    <span className="text-xs font-bold text-on-surface">Laporan Pertumbuhan</span>
                  </div>
                </div>
                <button className="px-8 py-3.5 bg-tertiary text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg text-sm flex items-center gap-2 group">
                  <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">nature</span>
                  Tanam Mangrove — Rp 25.000 / bibit
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
