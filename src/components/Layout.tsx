import { Outlet, Link, useLocation } from 'react-router-dom';
import Chatbot from './Chatbot';
import logo from '../assets/logo.png';

export default function Layout() {
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Edukasi', path: '/education' },
    { name: 'Donasi', path: '/donation' },
    { name: 'Pasar Maritim', path: '/ecommerce' },
    { name: 'Komunitas', path: '/community' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body-md overflow-x-hidden">
      {/* Header / Navbar */}
      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 shadow-[0_8px_32px_rgba(0,65,106,0.08)]">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-primary font-headline-md">
            <img src={logo} alt="MARA Logo" className="h-8 w-8 object-contain" />
            <span className="font-bold text-xl tracking-tight">MARA</span>
          </Link>
          
          <nav className="hidden md:flex gap-6 lg:gap-lg">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-label-lg text-sm transition-colors pb-1 ${
                  location.pathname === link.path
                    ? 'text-secondary border-b-2 border-secondary font-bold'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              to="/ecommerce" 
              className="p-1 text-on-surface-variant hover:text-secondary hover:scale-115 transition-all duration-200"
            >
              <span className="material-symbols-outlined text-2xl">shopping_cart</span>
            </Link>
            <Link 
              to="/login" 
              className="p-1 text-on-surface-variant hover:text-error hover:scale-115 transition-all duration-200 flex items-center gap-1"
              title="Keluar / Ganti Peran"
            >
              <span className="material-symbols-outlined text-2xl">account_circle</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Chatbot */}
      <Chatbot />

      {/* Footer */}
      <footer className="bg-primary text-white full-width border-t border-outline/10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 md:px-margin-desktop py-16 w-full max-w-7xl mx-auto">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="MARA Logo" className="h-8 w-8 object-contain brightness-0 invert" />
              <div className="font-headline-md text-xl text-secondary-fixed font-bold">MARA</div>
            </div>
            <p className="font-body-md text-sm text-white/80 leading-relaxed">
              Melindungi ekosistem laut melalui konservasi berbasis komunitas dan perdagangan berkelanjutan.
            </p>
            <div className="flex gap-4">
              <a className="text-white/60 hover:text-secondary-fixed" href="#">
                <span className="material-symbols-outlined">public</span>
              </a>
              <a className="text-white/60 hover:text-secondary-fixed" href="#">
                <span className="material-symbols-outlined">alternate_email</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-label-lg text-secondary-fixed mb-4 font-bold text-sm uppercase tracking-wider">Tautan Cepat</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/community" className="hover:text-secondary-fixed hover:underline decoration-secondary-fixed">Peta Komunitas</Link></li>
              <li><Link to="/donation" className="hover:text-secondary-fixed hover:underline decoration-secondary-fixed">Adopsi Tukik</Link></li>
              <li><Link to="/donation" className="hover:text-secondary-fixed hover:underline decoration-secondary-fixed">Donasi Mangrove</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-lg text-secondary-fixed mb-4 font-bold text-sm uppercase tracking-wider">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/ecommerce" className="hover:text-secondary-fixed hover:underline decoration-secondary-fixed">Kebijakan E-commerce</Link></li>
              <li><Link to="/login" className="hover:text-secondary-fixed hover:underline decoration-secondary-fixed">Login Mitra</Link></li>
              <li><Link to="/" className="hover:text-secondary-fixed hover:underline decoration-secondary-fixed">Laporan Dampak</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-lg text-secondary-fixed mb-4 font-bold text-sm uppercase tracking-wider">Metode Pembayaran</h4>
            <p className="text-xs text-white/80 mb-3">Mendukung semua bank di Indonesia, QRIS, & Visa.</p>
            <div className="flex flex-wrap gap-2">
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">QRIS</div>
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">VISA</div>
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">BCA</div>
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">BNI</div>
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">BRI</div>
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">Mandiri</div>
              <div className="bg-white px-2 py-1 rounded text-primary font-bold text-[10px]">BSI</div>
            </div>
            
            <h4 className="font-label-lg text-secondary-fixed mb-2 mt-6 font-bold text-sm uppercase tracking-wider">Berlangganan</h4>
            <div className="flex bg-white/10 rounded-lg p-1 border border-white/20">
              <input 
                className="bg-transparent border-none text-white focus:ring-0 w-full placeholder:text-white/40 text-sm px-2 py-1 outline-none" 
                placeholder="email@anda.com" 
                type="email"
              />
              <button className="bg-secondary text-white px-4 py-1 rounded-md text-xs font-bold hover:bg-secondary/90 transition-colors">GABUNG</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 px-6 md:px-margin-desktop text-center text-xs text-white/60">
          <p>© {new Date().getFullYear()} MARA Platform. Melindungi ekosistem laut Indonesia.</p>
        </div>
      </footer>
    </div>
  );
}
