import React from 'react';

export default function Ecommerce() {
  const products = [
  
  {
    "id": 1,
    "name": "Pro-Circle Hooks",
    "category": "Alat Maritim",
    "impact": "By-catch Reduction",
    "price": 120000,
    "image": "src/assets/circlehook.png",
    "tag": "BEST SELLER",
    "desc": "Reducing bycatch mortality by up to 90% in artisanal tuna fishing."
  },
  {
    "id": 2,
    "name": "Bamboo Spacers",
    "category": "Alat Maritim",
    "impact": "Habitat Restoration",
    "price": 450000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCXmqTXjJ5e-9r9rUI8gesJiojAbRlnNxLd1PCSKI-PN8nhSzeZd5Hfzpb4A3w4TGtIfxuaw51UF-iYEFLuP5kaCcfhjAIOm2ZzCR6KxbEiOuUM54OOFKuWPVPMlmQk_cOVUv8qpMrPrkTWjzSuMdnesRrNu_5GsMie31eC6YwqNMp5FOTKObxezUeDCbCtTjuEPNt1ce82q4AeWV_q55LX6U_FeIu6_KRB9HyX7ZcqXs7A3jzEgKE",
    "tag": "ECO-FRIENDLY",
    "desc": "Biodegradable structures for coral outplanting in shallow lagoon areas."
  },
  {
    "id": 3,
    "name": "Ghost Net Tote",
    "category": "Produk Pesisir",
    "impact": "Upcycled Waste",
    "price": 185000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuABaF6K8UYWwvAWVEOCQcdvwiHlxdLvwB0xJiz8W8UiYNtlMzJdLfWNgPACSuip1MnP8W6WpCz84p-CC74Mfro434sFtcjZIfvmIbhgC-auTgzcC9M5qGqnr6gNCtgdyWXejmt6X2hWi0-HFrL4e_0USMbH2ua-7chSivyramIpPjpc6yqmOgpg4YIZf15v7Lh3zdIU2KORvYYRzsyjQVYfpVDfgfhRrCg46IIDtEzRrWUMfiPLdgo",
    "tag": "RECYCLED",
    "desc": "Durable shopping bags woven from reclaimed nets by local cooperatives."
  },
  {
    "id": 4,
    "name": "Premium Keumamah",
    "category": "Produk Pesisir",
    "impact": "Sustainable Diet",
    "price": 75000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAluDsuRoxXNsabSkAnnpXf09Pm1H251C9rEbuQ-s0SAqDhQ_k_Pa8PDrUa9w58KFPSSeIsX54fag9ZLB9TZF4Br9sMrQalxMu4sVf85fPzrSWo6e6STxuVZNOEAOiHKki0X_dHk0N-LmjIotUL6DR2n6BM6y4CBxzxTSMSw3ull7UNnL0sL_2UbdBs0oglKr4iX2qvhpcsOKZg__n84ZOIyn4FcJrn2QFd-8velSKJFFb-JZnTW9M",
    "tag": "LOCAL TASTE",
    "desc": "Traditional Acehnese sun-dried tuna, sourced from community-managed fleets."
  },
  {
    "id": 5,
    "name": "Kopi Gayo Organik",
    "category": "Produk Pesisir",
    "impact": "Fair Trade",
    "price": 95000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAdW3ZdV5zBSFCyT0-1lul1G4wmRorvoKQha2YcqTRY3CAVefEwhPikp3v7yfmpFxjIhl0SnEQICQuLFgRuIA1e8_pF_NzxulCP3fh7kGGU1dxNJy96yutoHhVpwHF_xQLGwJRRWf3cLYwelaTuz2qrCiOqbuQ62D11t0t-_SnM_FJanp9Z4rLlqwUibjw7FPK9KqrEwtukKAh2RHsY8ObV2qxC_E6DUS3JpM9yJCl0ak9LR-y93xc",
    "tag": "ORGANIC",
    "desc": "100% kopi arabika organik dari dataran tinggi Gayo, mendukung petani lokal."
  },
  {
    "id": 6,
    "name": "Sirup Mangrove",
    "category": "Produk Pesisir",
    "impact": "Conservation Product",
    "price": 45000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDgwRcmkrt84bluex-uLVU8Y4e9AlZIf4abOy3opoev1_hlDXdXDkuLvimE8dNaRj21TbD-CLw7DEOiqI0YSiUv1hmdO7vnoAGqOJv6LoCM_czTwEP6XWrJ-clXOj75wDqnZOzGce24Liuwua2CaKKEY8-t1bgFEf5iOFrukl1G8nh-ey7tdqj8O-16TqoBl27WQuxo2uwMfqCDoIxj3rx_9ekASdeyGw0c3J_CzUvvN-9SKhlbG9s",
    "tag": "ECO-PRODUCT",
    "desc": "Sirup buah mangrove alami, setiap pembelian mendukung penanaman mangrove baru."
  },
  {
    "id": 7,
    "name": "Sabun Rumput Laut",
    "category": "Kerajinan Daur Ulang",
    "impact": "Natural Product",
    "price": 35000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA4l213F0c4XZBakkKc4ZBvZJn1mYHN-X0gLCbGtQemy0vnDpIo8JzUPmz1b9hmAhDvTNn3p2KYot03k2D089JTt5B8IbVYth-wK7NpIIdLQMM6zR61EhZW-ZMj66FZrV4uQbgyJT6BLioE_bwiuw4e9FMAnxInPGjiMNOSLk9oo8Ovj1ZuaBdoY8HHe_vQmHK8RYVYSoYZ8kPdE276PuGQj4BfJ_V4F8sJHXI7BdRVdmgwLE3-L4g",
    "tag": "NATURAL",
    "desc": "Sabun handmade dari rumput laut Aceh, kaya mineral untuk kulit sehat dan lembut."
  },
  {
    "id": 8,
    "name": "Kalung Terumbu Daur Ulang",
    "category": "Kerajinan Daur Ulang",
    "impact": "Upcycled Craft",
    "price": 65000,
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDTNzlT2xjN7jjWRneu9xV3KRuWYG-bJAZCm9W42lBt8mihV1dQdZbbikaHjrzu4UV8AoiLMhexkEzg6YIUCpVr2DGPt5wo4_u4ytHzCw1e1SyuZzx8VV9nlW10hngRH5Ix-AHGm5IPmoIrqShznSOaR_2HbzuIGVm861lr1PGN77hHYfBX1jmz-wlwSaUYkzy4dlSYpll5zsl_BZlzp8wnOkJ4g16g4ON5uqPersld6YsMVyL3yig",
    "tag": "HANDMADE",
    "desc": "Kalung unik dari bahan daur ulang laut, dibuat oleh pengrajin wanita pesisir Aceh."
  },
  {
    "id": 9,
    "name": "Turtle Excluder Device (TED)",
    "category": "Alat Maritim",
    "impact": "By-catch Reduction",
    "price": 750000,
    "image": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=500",
    "tag": "INNOVATION",
    "desc": "Alat tambahan pada jaring trawl yang memungkinkan penyu lolos, efektif mencegah bycatch hewan dilindungi."
  },
  {
    "id": 10,
    "name": "Jaring Biodegradable",
    "category": "Alat Maritim",
    "impact": "Ocean Friendly",
    "price": 320000,
    "image": "https://images.unsplash.com/photo-1596703212876-0f81d1136b69?auto=format&fit=crop&q=80&w=500",
    "tag": "ECO-GEAR",
    "desc": "Jaring ramah lingkungan yang dapat terurai alami, meminimalisir risiko ghost net di lautan."
  },
  {
    "id": 11,
    "name": "LED Net Illumination",
    "category": "Alat Maritim",
    "impact": "By-catch Reduction",
    "price": 150000,
    "image": "https://images.unsplash.com/photo-1518113426760-449339e16278?auto=format&fit=crop&q=80&w=500",
    "tag": "TECH",
    "desc": "Lampu LED penanda jaring penurun bycatch penyu laut tanpa mengurangi jumlah tangkapan ikan target."
  },
  {
    "id": 12,
    "name": "Set Sedotan Bambu Sabang",
    "category": "Produk Pengganti Plastik",
    "impact": "Plastic Free",
    "price": 25000,
    "image": "https://images.unsplash.com/photo-1585042857500-610e7b8c7515?auto=format&fit=crop&q=80&w=500",
    "tag": "ZERO WASTE",
    "desc": "Sedotan bambu alami berkualitas tinggi, langkah kecil mencegah sampah plastik tertelan oleh penyu."
  },
  {
    "id": 13,
    "name": "Piring Pelepah Pinang",
    "category": "Produk Pengganti Plastik",
    "impact": "Biodegradable",
    "price": 45000,
    "image": "https://images.unsplash.com/photo-1611078810260-84c4002dc86e?auto=format&fit=crop&q=80&w=500",
    "tag": "COMPOSTABLE",
    "desc": "Wadah makanan sekali pakai dari pelepah pinang, 100% dapat dikomposkan dan mendukung UMKM pesisir."
  },
  {
    "id": 14,
    "name": "Ocean Net Backpack",
    "category": "Kerajinan Daur Ulang",
    "impact": "Upcycled Waste",
    "price": 220000,
    "image": "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=500",
    "tag": "UPCYCLED",
    "desc": "Tas punggung kokoh dan stylish berbahan dasar jaring ikan bekas untuk mengurangi limbah laut."
  },
  {
    "id": 15,
    "name": "Gelang Sea Glass Weh",
    "category": "Kerajinan Daur Ulang",
    "impact": "Upcycled Craft",
    "price": 55000,
    "image": "https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?auto=format&fit=crop&q=80&w=500",
    "tag": "HANDMADE",
    "desc": "Perhiasan gelang dari sea glass (pecahan kaca yang terkikis ombak) pesisir Pulau Weh."
  },
  {
    "id": 16,
    "name": "Reef-Safe Sunscreen",
    "category": "Kosmetik Ramah Karang",
    "impact": "Coral Protection",
    "price": 130000,
    "image": "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=500",
    "tag": "REEF SAFE",
    "desc": "Tabir surya bebas oxybenzone & octinoxate, sangat aman untuk terumbu karang saat snorkeling atau diving."
  },
  {
    "id": 17,
    "name": "T-Shirt Konservasi Penyu",
    "category": "Merchandise Edukasi",
    "impact": "Education",
    "price": 110000,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=500",
    "tag": "LOCAL DESIGN",
    "desc": "Kaus katun nyaman dengan desain kampanye pelestarian penyu oleh seniman pesisir."
  },
  {
    "id": 18,
    "name": "Madu Hutan Mangrove",
    "category": "Produk Pesisir",
    "impact": "Sustainable Harvest",
    "price": 85000,
    "image": "https://images.unsplash.com/photo-1587049352847-81a56d773c1c?auto=format&fit=crop&q=80&w=500",
    "tag": "ORGANIC",
    "desc": "Madu murni dari nektar bunga mangrove, memajukan ekonomi warga sambil menjaga tutupan hijau pantai."
  }

  ];

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[614px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center scale-105 animate-[pulse_10s_ease-in-out_infinite]" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8Zj_sZXPb-sZQF4klRru7qFG8lZE_zyz16WGUq2ZauiN7Cnt2QYXaT-hLDKttmZAOpZ92CS5A1Ia2_LB1DAesjB4ql6F9fZoQJwtFUurh0TpLvSEPxUCC_22KBO4LwE7Y7T7FEMKzXSYFGcfrAhm7XfGr4Hq7ijTXeT_dyAEMQuwx5APimxMCORTYXgzQ5LEVvh4NCexPTb66JjFpGZJ_LrsU2vptXKYItIQFtCZC7BJJ2CsoX2U')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>
        </div>
        <div className="relative z-10 px-6 md:px-margin-desktop max-w-7xl mx-auto w-full">
          <div className="max-w-2xl text-white">
            <span className="inline-block px-4 py-1 bg-tertiary text-on-tertiary font-label-sm rounded-full mb-4 uppercase tracking-wider">Sumber Daya Berkelanjutan</span>
            <h1 className="font-display-lg text-4xl md:text-6xl mb-6">Peralatan untuk <span className="text-secondary-fixed">Laut yang Sehat</span></h1>
            <p className="font-body-lg mb-8 opacity-90 max-w-lg">Dukung konservasi maritim Indonesia melalui alat tangkap bersertifikat ramah lingkungan dan produk komunitas pesisir.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#alat-konservasi" className="px-6 py-3 bg-secondary text-white font-label-lg rounded-xl shadow-lg hover:bg-secondary/90 transition-all">Beli Alat Maritim</a>
              <a href="#produk-pesisir" className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-label-lg rounded-xl hover:bg-white/20 transition-all">Produk Pesisir</a>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Main Area */}
      <main className="max-w-7xl mx-auto px-6 md:px-margin-desktop py-12 md:py-xxl">
        <div className="flex flex-col md:flex-row gap-8 md:gap-xl">
          
          {/* Filter Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="md:sticky md:top-24 space-y-8 md:space-y-xl">
              <div>
                <h3 className="font-headline-md text-primary mb-4">Kategori</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="rounded border-outline-variant text-secondary focus:ring-secondary" />
                    <span className="font-body-md text-on-surface-variant group-hover:text-secondary transition-colors">Alat Maritim</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="rounded border-outline-variant text-secondary focus:ring-secondary" />
                    <span className="font-body-md text-on-surface-variant group-hover:text-secondary transition-colors">Produk Pesisir</span>
                  </label>
                </div>
              </div>
              
              <div>
                <h3 className="font-headline-md text-primary mb-4">Tingkat Dampak</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="impact" className="text-secondary focus:ring-secondary" />
                    <span className="font-body-md text-on-surface-variant group-hover:text-secondary transition-colors">Pengurangan Tangkapan Sampingan</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="impact" className="text-secondary focus:ring-secondary" />
                    <span className="font-body-md text-on-surface-variant group-hover:text-secondary transition-colors">Restorasi Habitat</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="impact" className="text-secondary focus:ring-secondary" />
                    <span className="font-body-md text-on-surface-variant group-hover:text-secondary transition-colors">Limbah Daur Ulang</span>
                  </label>
                </div>
              </div>
              
              <div className="p-6 bg-surface-container rounded-xl">
                <div className="flex items-center gap-2 text-secondary mb-2">
                  <span className="material-symbols-outlined">eco</span>
                  <span className="font-label-lg">Dasbor Dampak</span>
                </div>
                <p className="font-label-sm text-on-surface-variant mb-4">15% dari setiap pembelian disalurkan langsung untuk Restorasi Terumbu Karang.</p>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-[75%] relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30 animate-pulse"></div>
                  </div>
                </div>
                <span className="block mt-2 text-right font-label-sm font-bold text-secondary">Target 75% Tercapai</span>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow space-y-16">
            
            {/* Section 1: Alat Konservasi & Maritim */}
            <div id="alat-konservasi">
              <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
                <div>
                  <h2 className="font-headline-lg text-3xl text-primary">Alat Konservasi & Maritim</h2>
                  <p className="text-on-surface-variant mt-2">Peralatan untuk nelayan dan konservator, dirancang khusus untuk melindungi keanekaragaman hayati laut kita.</p>
                </div>
                <span className="text-secondary font-label-lg hidden md:block">
                  {products.filter(p => p.category.includes('Alat') || p.category.includes('Konservasi')).length} Produk
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.filter(p => p.category.includes('Alat') || p.category.includes('Konservasi')).map((item) => (
                  <div key={item.id} className="group bg-surface rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.08)] hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col">
                    <div className="relative aspect-square">
                      <div 
                        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      ></div>
                      <div className="absolute top-3 left-3 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded font-label-sm text-xs">
                        {item.tag}
                      </div>
                      <button className="absolute bottom-3 right-3 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors shadow-lg">
                        <span className="material-symbols-outlined">add_shopping_cart</span>
                      </button>
                    </div>
                    <div className="p-5 flex-grow flex flex-col">
                      <div className="font-label-sm text-secondary mb-1 uppercase tracking-wide text-xs">{item.category}</div>
                      <h3 className="font-headline-md text-xl text-primary mb-2 leading-tight">{item.name}</h3>
                      <p className="font-body-md text-on-surface-variant flex-grow mb-4">{item.desc}</p>
                      <div className="font-headline-md text-2xl text-secondary mt-auto">
                        Rp {item.price.toLocaleString('id-ID')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Produk Pesisir & UMKM */}
            <div id="produk-pesisir">
              <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
                <div>
                  <h2 className="font-headline-lg text-3xl text-primary">Produk Pesisir & Kriya UMKM</h2>
                  <p className="text-on-surface-variant mt-2">Dukung pemberdayaan masyarakat dengan berbelanja kerajinan daur ulang dan hasil bumi pesisir.</p>
                </div>
                <span className="text-secondary font-label-lg hidden md:block">
                  {products.filter(p => !p.category.includes('Alat') && !p.category.includes('Konservasi')).length} Produk
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.filter(p => !p.category.includes('Alat') && !p.category.includes('Konservasi')).map((item) => (
                  <div key={item.id} className="group bg-surface rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.08)] hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col">
                    <div className="relative aspect-square">
                      <div 
                        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      ></div>
                      <div className="absolute top-3 left-3 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded font-label-sm text-xs">
                        {item.tag}
                      </div>
                      <button className="absolute bottom-3 right-3 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors shadow-lg">
                        <span className="material-symbols-outlined">add_shopping_cart</span>
                      </button>
                    </div>
                    <div className="p-5 flex-grow flex flex-col">
                      <div className="font-label-sm text-secondary mb-1 uppercase tracking-wide text-xs">{item.category}</div>
                      <h3 className="font-headline-md text-xl text-primary mb-2 leading-tight">{item.name}</h3>
                      <p className="font-body-md text-on-surface-variant flex-grow mb-4">{item.desc}</p>
                      <div className="font-headline-md text-2xl text-secondary mt-auto">
                        Rp {item.price.toLocaleString('id-ID')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
