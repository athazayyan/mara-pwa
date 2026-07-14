import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('user');
  const navigate = useNavigate();

  const handleDummyLogin = (role: string) => {
    if (role === 'konservator') {
      setEmail('budi.konservator@mara.id');
      setPassword('konservator123');
    } else if (role === 'penjual') {
      setEmail('toko.lestari@mara.id');
      setPassword('penjual123');
    } else {
      setEmail('siti.user@gmail.com');
      setPassword('user123');
    }
    setSelectedRole(role);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and navigate to home
    localStorage.setItem('mara_role', selectedRole);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-container rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-fixed rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-5xl z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left: Branding & Info */}
        <div className="space-y-6 md:pr-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full text-secondary font-label-lg mb-2">
            <span className="material-symbols-outlined text-[18px]">water_drop</span>
            Platform MARA E2PAC
          </div>
          <h1 className="font-display-lg text-4xl md:text-5xl text-primary font-bold leading-tight">
            Mendukung Konservasi Maritim Berkelanjutan
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-lg">
            Platform edukasi, donasi, dan e-commerce ramah lingkungan untuk pelestarian Penyu, Mangrove, dan Terumbu Karang di Indonesia.
          </p>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-surface-container rounded-xl border border-outline-variant/30 flex gap-3">
              <span className="material-symbols-outlined text-secondary text-3xl">public</span>
              <div>
                <div className="font-label-sm uppercase text-outline">Edukasi</div>
                <div className="font-label-lg text-on-surface">Kamera 360 &amp; Materi</div>
              </div>
            </div>
            <div className="p-4 bg-surface-container rounded-xl border border-outline-variant/30 flex gap-3">
              <span className="material-symbols-outlined text-secondary text-3xl">volunteer_activism</span>
              <div>
                <div className="font-label-sm uppercase text-outline">Donasi</div>
                <div className="font-label-lg text-on-surface">Adopsi Simbolis</div>
              </div>
            </div>
            <div className="p-4 bg-surface-container rounded-xl border border-outline-variant/30 flex gap-3">
              <span className="material-symbols-outlined text-secondary text-3xl">storefront</span>
              <div>
                <div className="font-label-sm uppercase text-outline">Ekonomi</div>
                <div className="font-label-lg text-on-surface">E-commerce Maritim</div>
              </div>
            </div>
            <div className="p-4 bg-surface-container rounded-xl border border-outline-variant/30 flex gap-3">
              <span className="material-symbols-outlined text-secondary text-3xl">groups</span>
              <div>
                <div className="font-label-sm uppercase text-outline">Partisipasi</div>
                <div className="font-label-lg text-on-surface">Peta Komunitas</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="glass-panel p-8 md:p-10 rounded-2xl shadow-[0_8px_32px_rgba(0,65,106,0.08)] w-full max-w-md mx-auto">
          <h2 className="font-headline-md text-2xl text-primary mb-2">Masuk ke Akun</h2>
          <p className="font-body-md text-on-surface-variant mb-6">Pilih akun dummy untuk mencoba peran yang berbeda.</p>

          <div className="grid grid-cols-3 gap-2 mb-8">
            <button
              type="button"
              onClick={() => handleDummyLogin('konservator')}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedRole === 'konservator'
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-surface border-outline-variant/50 text-on-surface hover:border-secondary'
              }`}
            >
              <span className="material-symbols-outlined mb-1">admin_panel_settings</span>
              <span className="font-label-sm text-[10px] text-center leading-tight">Konservator (Bisa Jual)</span>
            </button>
            <button
              type="button"
              onClick={() => handleDummyLogin('penjual')}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedRole === 'penjual'
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-surface border-outline-variant/50 text-on-surface hover:border-secondary'
              }`}
            >
              <span className="material-symbols-outlined mb-1">storefront</span>
              <span className="font-label-sm text-[10px] text-center leading-tight">Penjual E-Commerce</span>
            </button>
            <button
              type="button"
              onClick={() => handleDummyLogin('user')}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedRole === 'user'
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-surface border-outline-variant/50 text-on-surface hover:border-secondary'
              }`}
            >
              <span className="material-symbols-outlined mb-1">account_circle</span>
              <span className="font-label-sm text-[10px] text-center leading-tight">User / Donatur</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-label-sm text-on-surface-variant mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-primary-container/20 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-body-md"
                placeholder="Masukkan email"
                required
              />
            </div>
            <div>
              <label className="block font-label-sm text-on-surface-variant mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-primary-container/20 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-body-md"
                placeholder="Masukkan password"
                required
              />
            </div>
            <div className="flex justify-between items-center mb-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-secondary border-outline-variant/50 focus:ring-secondary" />
                <span className="font-label-sm text-on-surface-variant">Ingat saya</span>
              </label>
              <a href="#" className="font-label-sm text-secondary hover:underline">Lupa password?</a>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-white rounded-lg font-label-lg hover:bg-primary-container transition-all shadow-md flex items-center justify-center gap-2 mt-4 group"
            >
              Masuk
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </form>
          
          <div className="mt-6 text-center font-body-sm text-on-surface-variant">
            Belum punya akun? <a href="#" className="font-label-sm text-secondary hover:underline">Daftar sekarang</a>
          </div>
        </div>
      </div>
    </div>
  );
}
