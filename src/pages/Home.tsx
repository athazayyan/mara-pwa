import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [role, setRole] = useState('user');

  useEffect(() => {
    const savedRole = localStorage.getItem('mara_role');
    if (savedRole) setRole(savedRole);
  }, []);

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      
      {/* Welcome Bar / Role Simulator Indicator */}
      <div className="bg-surface-container py-3 px-6 md:px-margin-desktop border-b border-outline-variant/30 flex justify-between items-center text-xs md:text-sm max-w-7xl mx-auto rounded-b-xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
          <span className="text-on-surface-variant font-medium">
            Peran Aktif: <span className="text-primary font-bold capitalize">{role === 'user' ? 'pengguna' : role}</span>
          </span>
        </div>
        {role !== 'user' && (
          <div className="flex gap-4">
            {role === 'konservator' && (
              <Link to="/dashboard/konservator" className="px-4 py-1.5 bg-secondary text-white rounded-lg font-bold text-xs hover:bg-secondary/90 transition-all flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
                Buka Dashboard Konservator
              </Link>
            )}
            {role === 'penjual' && (
              <Link to="/dashboard/seller" className="px-4 py-1.5 bg-secondary text-white rounded-lg font-bold text-xs hover:bg-secondary/90 transition-all flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">storefront</span>
                Buka Dashboard Seller
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Hero Section with 360 Virtual Tour CTA */}
      <section className="relative min-h-[75vh] md:min-h-[921px] flex items-center overflow-hidden py-16">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDTNzlT2xjN7jjWRneu9xV3KRuWYG-bJAZCm9W42lBt8mihV1dQdZbbikaHjrzu4UV8AoiLMhexkEzg6YIUCpVr2DGPt5wo4_u4ytHzCw1e1SyuZzx8VV9nlW10hngRH5Ix-AHGm5IPmoIrqShznSOaR_2HbzuIGVm861lr1PGN77hHYfBX1jmz-wlwSaUYkzy4dlSYpll5zsl_BZlzp8wnOkJ4g16g4ON5uqPersld6YsMVyL3yig')" 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-background"></div>
        </div>
        <div className="relative z-10 px-6 md:px-margin-desktop max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block px-4 py-1 bg-secondary/25 border border-secondary text-secondary rounded-full font-label-lg text-xs backdrop-blur-sm">
              Eksplorasi Imersif
            </span>
            <h1 className="font-display-lg text-4xl md:text-6xl text-white drop-shadow-md leading-tight">
              Menyelami <br/><span className="text-secondary-fixed font-bold">Laut Indonesia</span>
            </h1>
            <p className="font-body-lg text-lg text-white/90 max-w-lg">
              Rasakan keindahan terumbu karang Nusantara yang tak tersentuh melalui portal lautan virtual beresolusi tinggi kami.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                to="/education" 
                className="px-6 py-3.5 bg-primary text-white rounded-xl font-label-lg hover:bg-primary-container transition-all flex items-center gap-2 shadow-lg group"
              >
                <span className="material-symbols-outlined group-hover:rotate-180 transition-transform">360</span>
                MULAI TUR VIRTUAL 360
              </Link>
              <Link 
                to="/donation" 
                className="px-6 py-3.5 border-2 border-secondary text-secondary bg-surface/50 backdrop-blur-md rounded-xl font-label-lg hover:bg-secondary hover:text-white transition-all"
              >
                LIHAT KAMPANYE
              </Link>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="glass-panel p-4 rounded-xl shadow-2xl animate-pulse">
              <div className="aspect-video rounded-lg overflow-hidden relative border-2 border-secondary/30">
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <span className="material-symbols-outlined text-white text-6xl opacity-80 cursor-pointer hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>
                    play_circle
                  </span>
                </div>
                <div 
                  className="w-full h-full bg-cover bg-center" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdW3ZdV5zBSFCyT0-1lul1G4wmRorvoKQha2YcqTRY3CAVefEwhPikp3v7yfmpFxjIhl0SnEQICQuLFgRuIA1e8_pF_NzxulCP3fh7kGGU1dxNJy96yutoHhVpwHF_xQLGwJRRWf3cLYwelaTuz2qrCiOqbuQ62D11t0t-_SnM_FJanp9Z4rLlqwUibjw7FPK9KqrEwtukKAh2RHsY8ObV2qxC_E6DUS3JpM9yJCl0ak9LR-y93xc')" 
                  }}
                ></div>
              </div>
              <div className="mt-4 flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-error rounded-full animate-ping"></div>
                  <span className="font-label-sm uppercase tracking-widest text-on-surface-variant font-bold">Penyelaman Langsung: Pulau Weh</span>
                </div>
                <span className="font-label-sm text-secondary font-bold">2.4k PENJELAJAH</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Conservation Campaigns */}
      <section className="py-20 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold">Kampanye Konservasi Aktif</h2>
              <p className="font-body-md text-on-surface-variant max-w-xl">Setiap kontribusi mendorong inisiatif lokal untuk memulihkan dan melindungi ekosistem pesisir.</p>
            </div>
            <Link 
              to="/donation" 
              className="text-secondary font-label-lg hover:underline flex items-center gap-1 font-bold"
            >
              LIHAT SEMUA MISI <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Turtle Adoption */}
            <div className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.08)] hover:-translate-y-2 transition-transform duration-300 flex flex-col border border-outline-variant/20">
              <div className="h-64 relative">
                <div className="absolute top-4 left-4 bg-tertiary text-white px-3 py-1 rounded-full font-label-sm text-xs z-10 font-bold">MENDESAK</div>
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBoCgKi2OuVatEBWdFhUzC58RjgOdQ_KjYIQ60ueGFe_9VUQWJaOIeCXY6EeGopEqfcCOaBuJGFwr35hI6F9AcgNuMuLjTjr29R2Rtg6Cji5ySrpoq1FTP0JRNYWdJDNqjZaFkw7vLkVN4E_k-H545zzmdvsFgK4RQejUC6WeEB4FcmxW3x9kVlKB1Nmy_cqVyyG4U3n6WlpxkhiKulyiiuzKthIwZ1WDWfp2Y6hoMzBaD9Mnap10A')" 
                  }}
                ></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-headline-md text-xl text-primary font-bold mb-2">Suaka Penyu</h3>
                <p className="font-body-md text-on-surface-variant mb-6">Lindungi lokasi peneluran penting dari perburuan liar dan erosi lingkungan.</p>
                <div className="mt-auto space-y-4">
                  <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-[72%]"></div>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-on-surface">Didanai 72%</span>
                    <span className="text-primary">Rp 45.000.000 / 60M</span>
                  </div>
                  <Link 
                    to="/donation" 
                    className="block text-center w-full py-3 bg-primary text-white rounded-lg font-label-lg hover:bg-primary-container transition-colors font-bold text-sm"
                  >
                    ADOPSI SARANG
                  </Link>
                </div>
              </div>
            </div>

            {/* Ghost Net Retrieval */}
            <div className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.08)] hover:-translate-y-2 transition-transform duration-300 flex flex-col border border-outline-variant/20">
              <div className="h-64 relative">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCsYp9hLIGeJYxB5mT9XlegZAFwfwtV8NWy4aROcNAROUi3LKxSfk4y_QY7eH2Vm1vMB6Xp8G8oNNdlGsRtb9u99ft6xVjjG3-kP4eqAZknkmp42FC76WjUVr1q-hDjOlWL7MeM6RBvdFtN6wYAgaJAFG-QwL3Nm-7Hs4ouIJNIco0mb_lAR-S0Z2UhAi9Cjf98rK4Rr2EB9zODMK27Rc5QCem_BFIbdidcRberUUFC2QVb7FS0874')" 
                  }}
                ></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-headline-md text-xl text-primary font-bold mb-2">Pembersihan Jaring Hantu</h3>
                <p className="font-body-md text-on-surface-variant mb-6">Menyingkirkan jaring ikan terbengkalai yang menjebak biota laut di sepanjang garis pantai.</p>
                <div className="mt-auto space-y-4">
                  <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-[48%]"></div>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-on-surface">Didanai 48%</span>
                    <span className="text-primary">Rp 12.500.000 / 25M</span>
                  </div>
                  <Link 
                    to="/donation" 
                    className="block text-center w-full py-3 bg-primary text-white rounded-lg font-label-lg hover:bg-primary-container transition-colors font-bold text-sm"
                  >
                    DANAI TIM
                  </Link>
                </div>
              </div>
            </div>

            {/* Mangrove Reforestation */}
            <div className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,65,106,0.08)] hover:-translate-y-2 transition-transform duration-300 flex flex-col border border-outline-variant/20">
              <div className="h-64 relative">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgwRcmkrt84bluex-uLVU8Y4e9AlZIf4abOy3opoev1_hlDXdXDkuLvimE8dNaRj21TbD-CLw7DEOiqI0YSiUv1hmdO7vnoAGqOJv6LoCM_czTwEP6XWrJ-clXOj75wDqnZOzGce24Liuwua2CaKKEY8-t1bgFEf5iOFrukl1G8nh-ey7tdqj8O-16TqoBl27WQuxo2uwMfqCDoIxj3rx_9ekASdeyGw0c3J_CzUvvN-9SKhlbG9s')" 
                  }}
                ></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-headline-md text-xl text-primary font-bold mb-2">Penanaman Mangrove</h3>
                <p className="font-body-md text-on-surface-variant mb-6">Memulihkan pelindung alami yang menjaga komunitas pesisir dari naiknya permukaan laut.</p>
                <div className="mt-auto space-y-4">
                  <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-[90%]"></div>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-on-surface">Didanai 90%</span>
                    <span className="text-primary">Rp 81.000.000 / 90M</span>
                  </div>
                  <Link 
                    to="/donation" 
                    className="block text-center w-full py-3 bg-secondary text-white rounded-lg font-label-lg hover:opacity-90 transition-opacity font-bold text-sm"
                  >
                    SELESAIKAN TARGET
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map of 7 KKPD Aceh */}
      <section className="py-20 bg-primary text-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-display-lg text-3xl md:text-4xl text-secondary-fixed font-bold leading-tight">Para Pelindung Laut</h2>
            <p className="font-body-lg text-primary-fixed/80">Jelajahi Kawasan Konservasi Perairan Daerah (KKPD) di seluruh Nusantara. Setiap zona mewakili suaka biologis unik yang dikelola dengan kearifan lokal.</p>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-primary-container border border-on-primary-fixed-variant flex items-center gap-4 group hover:bg-secondary/20 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold">01</div>
                <div>
                  <div className="font-headline-md text-lg font-bold">Pulau Weh</div>
                  <div className="font-label-sm text-xs text-primary-fixed-dim">Taman Wisata Perairan Sabang</div>
                </div>
                <span className="material-symbols-outlined ml-auto group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>
              <div className="p-4 rounded-xl bg-primary-container border border-on-primary-fixed-variant flex items-center gap-4 group hover:bg-secondary/20 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-secondary/50 text-white flex items-center justify-center font-bold">02</div>
                <div>
                  <div className="font-headline-md text-lg font-bold">Kepulauan Banyak</div>
                  <div className="font-label-sm text-xs text-primary-fixed-dim">Biosfer Aceh Singkil</div>
                </div>
                <span className="material-symbols-outlined ml-auto group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </div>
            <div className="pt-2">
              <Link 
                to="/community" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
              >
                Eksplor Komunitas
                <span className="material-symbols-outlined text-[18px]">map</span>
              </Link>
            </div>
          </div>
          
          <div className="lg:col-span-3 h-[450px] rounded-2xl overflow-hidden border-4 border-primary-container relative group shadow-2xl">
            <div 
              className="w-full h-full bg-slate-800 bg-cover bg-center" 
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaUE5vTKlTkTQuFxvnuYy40gRecSpQ1p0G6xHBNzpbFmUBaI1wjzfW8Q2izFVsjG3Q422PhPgPTDhaZEfjxyxp8qIMUM03I2yP591k6A4l8vWiXncqKhKclFT3Q_iWbSo4IdJrY2ixQ6WZTjscnTUyjx_mv4qGPJR12gFLDOPDLOYFj72MWZ2KjUisiEpzH0wkoiGdtnUjXSHGaWDduNtF6zowZVKCf2Ds9ELL2Pmz7X0WxPqxi2k')" 
              }}
            ></div>
            {/* Interactive Overlay Pins */}
            <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-secondary-fixed rounded-full shadow-[0_0_20px_#62f8f6] animate-bounce"></div>
            <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-secondary-fixed rounded-full shadow-[0_0_20px_#62f8f6] animate-bounce delay-700"></div>
            <div className="absolute bottom-6 right-6 p-4 glass-panel rounded-lg max-w-xs text-on-surface">
              <p className="font-label-lg font-bold text-xs">STATUS TERKINI</p>
              <p className="font-body-md text-xs mt-1">Kejernihan Air: Sangat Baik (18m)<br/>Kesehatan Karang: Membaik</p>
            </div>
          </div>
        </div>
      </section>

      {/* Eco-Friendly Shop Highlights */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-12">
            <span className="font-label-lg text-secondary tracking-widest uppercase font-bold text-xs">Dukungan Melalui Perdagangan</span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold mt-2">Produk Ramah Lingkungan</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Hooks */}
            <div className="group bg-white rounded-xl p-4 border border-outline-variant hover:border-secondary transition-all flex flex-col">
              <div className="aspect-square rounded-lg overflow-hidden mb-4 relative">
                <div className="absolute top-2 left-2 bg-tertiary-container text-on-tertiary-container px-2 py-0.5 rounded font-label-sm text-[10px]">TERLARIS</div>
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLn9V0wwGnly7W2ccoKKsXQR_BaD_p3diJUCEs4-NqKn9ln--TW5geTyN8-9ghULAnZbK3kl1pJYkhmamLcZr9IwcIa4VLr9jqKa-PflOYPeq9trC3R-z0LGEcQMZiFktpv12FZeheJV_L3khzw5jckUHb1PqPyslaoN8CD27fruzq1Fku9skaW-ab5zT5B2vVF8ObLTzKKDN5t-6dHuycqSmPlkmxSlXGv9_pM3aT2Vumbbz1J2c')" 
                  }}
                ></div>
              </div>
              <h3 className="font-headline-md text-base text-primary font-bold mb-1">Pro-Circle Hooks</h3>
              <p className="font-body-md text-xs text-on-surface-variant mb-4 flex-grow">Mengurangi kematian tangkapan sampingan (bycatch) hingga 90%.</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-headline-md text-secondary font-bold text-lg">Rp 120.000</span>
                <Link to="/ecommerce" className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                </Link>
              </div>
            </div>

            {/* Keumamah */}
            <div className="group bg-white rounded-xl p-4 border border-outline-variant hover:border-secondary transition-all flex flex-col">
              <div className="aspect-square rounded-lg overflow-hidden mb-4 relative">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAluDsuRoxXNsabSkAnnpXf09Pm1H251C9rEbuQ-s0SAqDhQ_k_Pa8PDrUa9w58KFPSSeIsX54fag9ZLB9TZF4Br9sMrQalxMu4sVf85fPzrSWo6e6STxuVZNOEAOiHKki0X_dHk0N-LmjIotUL6DR2n6BM6y4CBxzxTSMSw3ull7UNnL0sL_2UbdBs0oglKr4iX2qvhpcsOKZg__n84ZOIyn4FcJrn2QFd-8velSKJFFb-JZnTW9M')" 
                  }}
                ></div>
              </div>
              <h3 className="font-headline-md text-base text-primary font-bold mb-1">Premium Keumamah</h3>
              <p className="font-body-md text-xs text-on-surface-variant mb-4 flex-grow">Ikan kayu tradisional yang bersumber dari nelayan lokal.</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-headline-md text-secondary font-bold text-lg">Rp 75.000</span>
                <Link to="/ecommerce" className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                </Link>
              </div>
            </div>

            {/* Bamboo */}
            <div className="group bg-white rounded-xl p-4 border border-outline-variant hover:border-secondary transition-all flex flex-col">
              <div className="aspect-square rounded-lg overflow-hidden mb-4 relative">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXmqTXjJ5e-9r9rUI8gesJiojAbRlnNxLd1PCSKI-PN8nhSzeZd5Hfzpb4A3w4TGtIfxuaw51UF-iYEFLuP5kaCcfhjAIOm2ZzCR6KxbEiOuUM54OOFKuWPVPMlmQk_cOVUv8qpMrPrkTWjzSuMdnesRrNu_5GsMie31eC6YwqNMp5FOTKObxezUeDCbCtTjuEPNt1ce82q4AeWV_q55LX6U_FeIu6_KRB9HyX7ZcqXs7A3jzEgKE')" 
                  }}
                ></div>
              </div>
              <h3 className="font-headline-md text-base text-primary font-bold mb-1">Bambu Penopang</h3>
              <p className="font-body-md text-xs text-on-surface-variant mb-4 flex-grow">Struktur dapat diurai secara alami untuk penanaman karang.</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-headline-md text-secondary font-bold text-lg">Rp 450.000</span>
                <Link to="/ecommerce" className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                </Link>
              </div>
            </div>

            {/* Net Tote */}
            <div className="group bg-white rounded-xl p-4 border border-outline-variant hover:border-secondary transition-all flex flex-col">
              <div className="aspect-square rounded-lg overflow-hidden mb-4 relative">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                  style={{ 
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuABaF6K8UYWwvAWVEOCQcdvwiHlxdLvwB0xJiz8W8UiYNtlMzJdLfWNgPACSuip1MnP8W6WpCz84p-CC74Mfro434sFtcjZIfvmIbhgC-auTgzcC9M5qGqnr6gNCtgdyWXejmt6X2hWi0-HFrL4e_0USMbH2ua-7chSivyramIpPjpc6yqmOgpg4YIZf15v7Lh3zdIU2KORvYYRzsyjQVYfpVDfgfhRrCg46IIDtEzRrWUMfiPLdgo')" 
                  }}
                ></div>
              </div>
              <h3 className="font-headline-md text-base text-primary font-bold mb-1">Tas Jaring Hantu</h3>
              <p className="font-body-md text-xs text-on-surface-variant mb-4 flex-grow">Tas belanja awet yang ditenun dari jaring nelayan bekas.</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-headline-md text-secondary font-bold text-lg">Rp 185.000</span>
                <Link to="/ecommerce" className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Reporting Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
            <div 
              className="w-full h-full bg-cover bg-center" 
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA4l213F0c4XZBakkKc4ZBvZJn1mYHN-X0gLCbGtQemy0vnDpIo8JzUPmz1b9hmAhDvTNn3p2KYot03k2D089JTt5B8IbVYth-wK7NpIIdLQMM6zR61EhZW-ZMj66FZrV4uQbgyJT6BLioE_bwiuw4e9FMAnxInPGjiMNOSLk9oo8Ovj1ZuaBdoY8HHe_vQmHK8RYVYSoYZ8kPdE276PuGQj4BfJ_V4F8sJHXI7BdRVdmgwLE3-L4g')" 
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 p-6 text-white">
              <div className="font-display-lg text-4xl md:text-5xl font-bold">15,402+</div>
              <div className="font-body-lg text-lg">Tukik dilepasliarkan tahun ini</div>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold">Dampak Transparan</h2>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Kami percaya pada transparansi radikal. Setiap rupiah yang didonasikan dilacak dan dilaporkan dalam buku besar verifikasi blockchain publik kami. Lihat secara tepat ke mana kontribusi Anda disalurkan—mulai dari tag satelit penyu hingga perlengkapan edukasi masyarakat.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-surface-container rounded-xl border border-outline-variant/35">
                <div className="text-secondary font-bold text-2xl">94%</div>
                <div className="text-on-surface-variant font-label-sm text-xs uppercase font-medium mt-1">Pendanaan Langsung Lapangan</div>
              </div>
              <div className="p-4 bg-surface-container rounded-xl border border-outline-variant/35">
                <div className="text-secondary font-bold text-2xl">1.2 Ton</div>
                <div className="text-on-surface-variant font-label-sm text-xs uppercase font-medium mt-1">Jaring Hantu Disingkirkan</div>
              </div>
            </div>
            <button className="px-6 py-3.5 bg-primary text-white rounded-xl font-label-lg hover:shadow-xl transition-all font-bold text-sm">
              BACA LAPORAN DAMPAK 2024
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
