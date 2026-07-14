import React, { useState } from 'react';

export default function Community() {
  const [activeFilter, setActiveFilter] = useState('all');

  const testimonies = [
    {
      name: "Siti Aminah",
      role: "Pengguna / Donatur",
      avatar: "🧕",
      text: "Alhamdulillah, saya bisa mengadopsi tukik melalui platform ini! 🐢 Anak saya sangat senang melihat sertifikat digitalnya. Rasanya ikut menjaga laut Aceh meskipun dari jauh.",
      likes: 124,
      shares: 18,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoCgKi2OuVatEBWdFhUzC58RjgOdQ_KjYIQ60ueGFe_9VUQWJaOIeCXY6EeGopEqfcCOaBuJGFwr35hI6F9AcgNuMuLjTjr29R2Rtg6Cji5ySrpoq1FTP0JRNYWdJDNqjZaFkw7vLkVN4E_k-H545zzmdvsFgK4RQejUC6WeEB4FcmxW3x9kVlKB1Nmy_cqVyyG4U3n6WlpxkhiKulyiiuzKthIwZ1WDWfp2Y6hoMzBaD9Mnap10A",
      tag: "🐢 Adopsi Tukik",
      tagColor: "bg-blue-50 text-blue-700",
      date: "12 Jul 2026"
    },
    {
      name: "Budi Santoso",
      role: "Konservator — LSM Penyu Lestari",
      avatar: "👨‍🔬",
      text: "Platform MARA sangat membantu kami mengelola dana konservasi secara transparan. Donatur bisa melihat langsung progress kampanye kami. Tahun ini, kami berhasil melepaskan 3,500 tukik ke laut berkat dukungan melalui platform ini! 🌊",
      likes: 256,
      shares: 45,
      tag: "🐢 Konservasi Penyu",
      tagColor: "bg-teal-50 text-teal-700",
      date: "11 Jul 2026"
    },
    {
      name: "Toko Pesisir Lestari",
      role: "Seller — Produk Pesisir",
      avatar: "🏪",
      text: "Sejak bergabung di marketplace MARA, penjualan keumamah dan sirup mangrove kami naik 200%! Pembeli tahu bahwa produk kami mendukung konservasi 🌿. Terima kasih MARA!",
      likes: 89,
      shares: 12,
      tag: "🌿 Seller Pesisir",
      tagColor: "bg-green-50 text-green-700",
      date: "10 Jul 2026"
    },
    {
      name: "Ahmad Fadli",
      role: "Pengguna / Donatur",
      avatar: "👨",
      text: "Virtual tour 360°-nya keren banget! Rasanya seperti benar-benar diving di terumbu karang Sabang. Langsung termotivasi untuk donasi ke kampanye Ghost Net Retrieval. Let's clean our ocean! 🤿",
      likes: 178,
      shares: 32,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsYp9hLIGeJYxB5mT9XlegZAFwfwtV8NWy4aROcNAROUi3LKxSfk4y_QY7eH2Vm1vMB6Xp8G8oNNdlGsRtb9u99ft6xVjjG3-kP4eqAZknkmp42FC76WjUVr1q-hDjOlWL7MeM6RBvdFtN6wYAgaJAFG-QwL3Nm-7Hs4ouIJNIco0mb_lAR-S0Z2UhAi9Cjf98rK4Rr2EB9zODMK27Rc5QCem_BFIbdidcRberUUFC2QVb7FS0874",
      tag: "🤿 Virtual Tour",
      tagColor: "bg-sky-50 text-sky-700",
      date: "9 Jul 2026"
    },
    {
      name: "Dewi Kartika",
      role: "Pengguna / Donatur",
      avatar: "👩",
      text: "Sudah tanam 10 bibit mangrove melalui program adopsi! Setiap 3 bulan saya dapat laporan pertumbuhan. Senang sekali melihat bibit mangrove saya tumbuh menjadi pohon yang melindungi pesisir. 🌱💚",
      likes: 203,
      shares: 27,
      tag: "🌱 Adopsi Mangrove",
      tagColor: "bg-lime-50 text-lime-700",
      date: "8 Jul 2026"
    },
    {
      name: "Dr. Rizki Pratama",
      role: "Konservator — Sabang Divers",
      avatar: "🧑‍🏫",
      text: "Fitur dashboard konservator sangat lengkap! Saya bisa menambah materi edukasi diving dan konservasi, mengelola produk eco-friendly, serta memantau donasi yang masuk secara real-time. Game changer! 🎯",
      likes: 145,
      shares: 22,
      tag: "🐠 Konservasi Laut",
      tagColor: "bg-cyan-50 text-cyan-700",
      date: "7 Jul 2026"
    },
    {
      name: "Fatima Rahman",
      role: "Seller — Kerajinan Daur Ulang",
      avatar: "👩‍🎨",
      text: "Tas dan aksesoris dari jaring hantu (ghost net) yang kami buat sekarang bisa dijual ke seluruh Indonesia lewat marketplace MARA! Sampah laut berubah jadi produk fashion yang bermakna. ♻️✨",
      likes: 167,
      shares: 38,
      tag: "♻️ Daur Ulang Laut",
      tagColor: "bg-amber-50 text-amber-700",
      date: "6 Jul 2026"
    },
    {
      name: "Putri Nanda",
      role: "Pengguna / Donatur",
      avatar: "👧",
      text: "Anak saya umur 8 tahun jadi tahu pentingnya menjaga terumbu karang setelah belajar dari materi edukasi di MARA. Sekarang dia selalu minta untuk 'cek tukiknya' setiap hari 😄🐢",
      likes: 312,
      shares: 56,
      tag: "📚 Edukasi Anak",
      tagColor: "bg-pink-50 text-pink-700",
      date: "5 Jul 2026"
    },
  ];

  const filters = [
    { key: 'all', label: 'Semua', icon: 'apps' },
    { key: 'turtle', label: 'Tukik & Penyu', icon: 'pets' },
    { key: 'mangrove', label: 'Mangrove', icon: 'nature' },
    { key: 'seller', label: 'Seller', icon: 'storefront' },
    { key: 'konservator', label: 'Konservator', icon: 'admin_panel_settings' },
  ];

  const filteredTestimonies = activeFilter === 'all' ? testimonies : testimonies.filter(t => {
    if (activeFilter === 'turtle') return t.tag.includes('Tukik') || t.tag.includes('Penyu');
    if (activeFilter === 'mangrove') return t.tag.includes('Mangrove') || t.tag.includes('🌿') || t.tag.includes('🌱');
    if (activeFilter === 'seller') return t.role.includes('Seller');
    if (activeFilter === 'konservator') return t.role.includes('Konservator');
    return true;
  });

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden min-h-screen">
      
      {/* Header */}
      <section className="relative py-20 bg-primary text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-[-60px] left-[-60px] text-[200px] select-none rotate-12">🐢</div>
          <div className="absolute bottom-[-40px] right-[-40px] text-[160px] select-none -rotate-12">🌿</div>
          <div className="absolute top-[20%] right-[20%] text-[100px] select-none">🐠</div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <span className="font-label-lg text-secondary-fixed tracking-widest uppercase bg-secondary-fixed/15 px-4 py-1.5 rounded-full mb-6 inline-block font-bold text-xs">Komunitas</span>
          <h1 className="font-display-lg text-4xl md:text-5xl font-bold mb-4">Wall of Love 💙</h1>
          <p className="font-body-lg text-primary-fixed-dim text-lg">Cerita inspiratif dari para donatur, konservator, dan penjual yang bersama-sama menjaga laut Aceh.</p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-7xl mx-auto px-6 md:px-margin-desktop pt-10">
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-label-lg text-xs whitespace-nowrap transition-all border ${
                activeFilter === f.key
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-white text-on-surface-variant border-outline-variant/30 hover:border-primary hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Wall of Love */}
      <section className="max-w-7xl mx-auto px-6 md:px-margin-desktop py-12">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredTestimonies.map((t, idx) => (
            <div key={idx} className="break-inside-avoid bg-white rounded-2xl border border-outline-variant/20 shadow-[0_4px_24px_rgba(0,65,106,0.06)] hover:shadow-[0_8px_48px_rgba(0,65,106,0.12)] transition-all duration-300 overflow-hidden group">
              
              {/* Image if present */}
              {t.image && (
                <div className="w-full h-48 overflow-hidden">
                  <img src={t.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}

              <div className="p-6">
                {/* Tag */}
                <div className="mb-3">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold ${t.tagColor}`}>
                    {t.tag}
                  </span>
                </div>

                {/* User */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-2xl border-2 border-primary/10">
                    {t.avatar}
                  </div>
                  <div className="flex-grow">
                    <div className="font-bold text-primary text-sm">{t.name}</div>
                    <div className="text-on-surface-variant text-[11px]">{t.role}</div>
                  </div>
                  <span className="text-xs text-on-surface-variant">{t.date}</span>
                </div>

                {/* Text */}
                <p className="text-on-surface text-sm leading-relaxed mb-4">
                  {t.text}
                </p>

                {/* Footer */}
                <div className="flex items-center gap-6 pt-3 border-t border-outline-variant/15">
                  <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-error transition-colors group/btn">
                    <span className="material-symbols-outlined text-[18px] group-hover/btn:scale-125 transition-transform">favorite</span>
                    <span className="text-xs font-bold">{t.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-secondary transition-colors group/btn">
                    <span className="material-symbols-outlined text-[18px] group-hover/btn:scale-110 transition-transform">share</span>
                    <span className="text-xs font-bold">{t.shares}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors group/btn ml-auto">
                    <span className="material-symbols-outlined text-[18px] group-hover/btn:scale-110 transition-transform">chat_bubble_outline</span>
                    <span className="text-xs font-bold">Reply</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-br from-primary/5 via-secondary/5 to-tertiary/5 rounded-3xl p-10 border border-outline-variant/20">
            <div className="text-5xl mb-4">🐢 🌊 🌿</div>
            <h3 className="font-headline-md text-2xl text-primary font-bold mb-2">Bagikan Cerita Anda!</h3>
            <p className="text-on-surface-variant text-sm mb-6 max-w-md mx-auto">Sudah berkontribusi untuk kelestarian laut Aceh? Ceritakan pengalaman Anda dan inspirasi ribuan orang lainnya.</p>
            <button className="px-8 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-all shadow-lg text-sm inline-flex items-center gap-2">
              <span className="material-symbols-outlined">edit</span>
              Tulis Testimoni
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
