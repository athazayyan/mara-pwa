import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function KonservatorDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'materi' | 'produk' | 'donasi'>('overview');
  const [showAddMateri, setShowAddMateri] = useState(false);
  const [showAddProduk, setShowAddProduk] = useState(false);

  const materiList = [
    { id: 1, title: "Rehabilitasi Terumbu Karang", status: "Dipublikasi", views: 1240 },
    { id: 2, title: "Ekosistem Hutan Mangrove", status: "Dipublikasi", views: 890 },
    { id: 3, title: "Konservasi Tukik & Penyu", status: "Draft", views: 0 },
  ];

  const produkList = [
    { id: 1, name: "Pro-Circle Hooks", price: 120000, stock: 45, sold: 128 },
    { id: 2, name: "Bamboo Spacers", price: 450000, stock: 12, sold: 34 },
    { id: 3, name: "Ghost Net Tote", price: 185000, stock: 67, sold: 256 },
  ];

  const donasiList = [
    { id: 1, donor: "Siti Aminah", amount: 500000, campaign: "Turtle Nesting Sanctuary", date: "14 Jul 2026" },
    { id: 2, donor: "Ahmad Fadli", amount: 1000000, campaign: "Banda Aceh Mangroves", date: "13 Jul 2026" },
    { id: 3, donor: "Rizki Pratama", amount: 250000, campaign: "Ghost Net Retrieval", date: "12 Jul 2026" },
    { id: 4, donor: "Dewi Kartika", amount: 50000, campaign: "Adopsi Tukik", date: "11 Jul 2026" },
    { id: 5, donor: "Anonim", amount: 2000000, campaign: "Turtle Nesting Sanctuary", date: "10 Jul 2026" },
  ];

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">
      {/* Dashboard Header */}
      <section className="bg-primary text-white py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-secondary-fixed">admin_panel_settings</span>
                <span className="font-label-lg text-secondary-fixed uppercase tracking-widest text-xs">Konservator Panel</span>
              </div>
              <h1 className="font-headline-lg text-3xl font-bold">Dashboard Konservator</h1>
              <p className="text-primary-fixed-dim mt-1 text-sm">Kelola materi edukasi, marketplace, dan pantau donasi masuk.</p>
            </div>
            <Link to="/" className="px-5 py-2.5 bg-white/10 border border-white/20 text-white rounded-lg font-label-lg text-xs hover:bg-white/20 transition-all">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop -mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">school</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{materiList.length}</div>
              <div className="text-xs text-on-surface-variant font-medium">Materi Edukasi</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">storefront</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{produkList.length}</div>
              <div className="text-xs text-on-surface-variant font-medium">Produk Aktif</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">volunteer_activism</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">Rp 3.8M</div>
              <div className="text-xs text-on-surface-variant font-medium">Total Donasi</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">visibility</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">2,130</div>
              <div className="text-xs text-on-surface-variant font-medium">Views Materi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop mt-8">
        <div className="flex gap-1 bg-surface-container rounded-xl p-1 overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview', icon: 'dashboard' },
            { key: 'materi', label: 'Materi Edukasi', icon: 'school' },
            { key: 'produk', label: 'Produk Marketplace', icon: 'storefront' },
            { key: 'donasi', label: 'Donasi Masuk', icon: 'volunteer_activism' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-lg font-label-lg text-xs whitespace-nowrap transition-all ${
                activeTab === tab.key
                  ? 'bg-primary text-white shadow-md'
                  : 'text-on-surface-variant hover:bg-white hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop py-8">

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Donations */}
            <div className="bg-white rounded-xl p-6 border border-outline-variant/20 shadow-sm">
              <h3 className="font-headline-md text-lg text-primary font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">volunteer_activism</span>
                Donasi Terbaru
              </h3>
              <div className="space-y-3">
                {donasiList.slice(0, 3).map((d) => (
                  <div key={d.id} className="flex justify-between items-center p-3 bg-surface-container-low rounded-lg">
                    <div>
                      <div className="font-bold text-sm text-on-surface">{d.donor}</div>
                      <div className="text-xs text-on-surface-variant">{d.campaign}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-secondary text-sm">Rp {d.amount.toLocaleString('id-ID')}</div>
                      <div className="text-xs text-on-surface-variant">{d.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 border border-outline-variant/20 shadow-sm">
              <h3 className="font-headline-md text-lg text-primary font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">bolt</span>
                Aksi Cepat
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => { setActiveTab('materi'); setShowAddMateri(true); }} className="p-4 rounded-xl border-2 border-dashed border-secondary/30 hover:border-secondary hover:bg-secondary/5 transition-all text-center group">
                  <span className="material-symbols-outlined text-3xl text-secondary mb-2 group-hover:scale-110 transition-transform">add_circle</span>
                  <div className="font-bold text-sm text-primary">Tambah Materi</div>
                  <div className="text-xs text-on-surface-variant">Edukasi baru</div>
                </button>
                <button onClick={() => { setActiveTab('produk'); setShowAddProduk(true); }} className="p-4 rounded-xl border-2 border-dashed border-secondary/30 hover:border-secondary hover:bg-secondary/5 transition-all text-center group">
                  <span className="material-symbols-outlined text-3xl text-secondary mb-2 group-hover:scale-110 transition-transform">inventory_2</span>
                  <div className="font-bold text-sm text-primary">Tambah Produk</div>
                  <div className="text-xs text-on-surface-variant">Marketplace</div>
                </button>
                <button onClick={() => setActiveTab('donasi')} className="p-4 rounded-xl border-2 border-dashed border-secondary/30 hover:border-secondary hover:bg-secondary/5 transition-all text-center group">
                  <span className="material-symbols-outlined text-3xl text-secondary mb-2 group-hover:scale-110 transition-transform">monitoring</span>
                  <div className="font-bold text-sm text-primary">Lihat Donasi</div>
                  <div className="text-xs text-on-surface-variant">Laporan lengkap</div>
                </button>
                <Link to="/education" className="p-4 rounded-xl border-2 border-dashed border-secondary/30 hover:border-secondary hover:bg-secondary/5 transition-all text-center group">
                  <span className="material-symbols-outlined text-3xl text-secondary mb-2 group-hover:scale-110 transition-transform">360</span>
                  <div className="font-bold text-sm text-primary">Virtual Tour</div>
                  <div className="text-xs text-on-surface-variant">Kelola konten</div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* MATERI EDUKASI */}
        {activeTab === 'materi' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-xl text-primary font-bold">Daftar Materi Edukasi</h3>
              <button onClick={() => setShowAddMateri(!showAddMateri)} className="px-5 py-2.5 bg-secondary text-white rounded-lg font-label-lg text-xs hover:bg-secondary/90 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">add</span> Tambah Materi
              </button>
            </div>
            {showAddMateri && (
              <div className="bg-white rounded-xl p-6 border border-secondary/30 shadow-md mb-6">
                <h4 className="font-headline-md text-base text-primary font-bold mb-4">Buat Materi Baru</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm" placeholder="Judul Materi" />
                  <select className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm">
                    <option>Kategori: Terumbu Karang</option>
                    <option>Kategori: Mangrove</option>
                    <option>Kategori: Penyu</option>
                    <option>Kategori: Perikanan Berkelanjutan</option>
                  </select>
                  <textarea className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm md:col-span-2" rows={3} placeholder="Deskripsi materi..." />
                  <input type="file" className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest text-sm" />
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-lg font-label-lg text-xs hover:bg-primary-container transition-all">Simpan & Publikasi</button>
                  <button onClick={() => setShowAddMateri(false)} className="px-6 py-2.5 bg-surface-container text-on-surface-variant rounded-lg font-label-lg text-xs hover:bg-surface-container-high transition-all">Batal</button>
                </div>
              </div>
            )}
            <div className="bg-white rounded-xl border border-outline-variant/20 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-surface-container-high">
                  <tr>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Judul</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Status</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Views</th>
                    <th className="text-right px-6 py-3 font-label-lg text-xs text-on-surface-variant">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {materiList.map((m) => (
                    <tr key={m.id} className="border-t border-outline-variant/15 hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4 font-bold text-primary">{m.title}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${m.status === 'Dipublikasi' ? 'bg-secondary/10 text-secondary' : 'bg-surface-container-highest text-on-surface-variant'}`}>{m.status}</span>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">{m.views}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-secondary hover:underline text-xs font-bold mr-3">Edit</button>
                        <button className="text-error hover:underline text-xs font-bold">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUK MARKETPLACE */}
        {activeTab === 'produk' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-xl text-primary font-bold">Produk Marketplace</h3>
              <button onClick={() => setShowAddProduk(!showAddProduk)} className="px-5 py-2.5 bg-secondary text-white rounded-lg font-label-lg text-xs hover:bg-secondary/90 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">add</span> Tambah Produk
              </button>
            </div>
            {showAddProduk && (
              <div className="bg-white rounded-xl p-6 border border-secondary/30 shadow-md mb-6">
                <h4 className="font-headline-md text-base text-primary font-bold mb-4">Tambah Produk Baru</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm" placeholder="Nama Produk" />
                  <input type="number" className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm" placeholder="Harga (Rp)" />
                  <input type="number" className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm" placeholder="Stok" />
                  <select className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm">
                    <option>Kategori: Alat Maritim</option>
                    <option>Kategori: Produk Pesisir</option>
                    <option>Kategori: Kerajinan Daur Ulang</option>
                  </select>
                  <textarea className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm md:col-span-2" rows={3} placeholder="Deskripsi produk..." />
                  <input type="file" className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest text-sm" />
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-lg font-label-lg text-xs hover:bg-primary-container transition-all">Tambahkan Produk</button>
                  <button onClick={() => setShowAddProduk(false)} className="px-6 py-2.5 bg-surface-container text-on-surface-variant rounded-lg font-label-lg text-xs hover:bg-surface-container-high transition-all">Batal</button>
                </div>
              </div>
            )}
            <div className="bg-white rounded-xl border border-outline-variant/20 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-surface-container-high">
                  <tr>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Produk</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Harga</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Stok</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Terjual</th>
                    <th className="text-right px-6 py-3 font-label-lg text-xs text-on-surface-variant">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {produkList.map((p) => (
                    <tr key={p.id} className="border-t border-outline-variant/15 hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4 font-bold text-primary">{p.name}</td>
                      <td className="px-6 py-4 text-secondary font-bold">Rp {p.price.toLocaleString('id-ID')}</td>
                      <td className="px-6 py-4 text-on-surface-variant">{p.stock}</td>
                      <td className="px-6 py-4 text-on-surface-variant">{p.sold}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-secondary hover:underline text-xs font-bold mr-3">Edit</button>
                        <button className="text-error hover:underline text-xs font-bold">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DONASI */}
        {activeTab === 'donasi' && (
          <div>
            <h3 className="font-headline-md text-xl text-primary font-bold mb-6">Riwayat Donasi Masuk</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl p-5 border border-outline-variant/20 text-center">
                <div className="text-3xl font-bold text-secondary">Rp 3.800.000</div>
                <div className="text-xs text-on-surface-variant font-medium mt-1">Total Donasi Bulan Ini</div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-outline-variant/20 text-center">
                <div className="text-3xl font-bold text-primary">{donasiList.length}</div>
                <div className="text-xs text-on-surface-variant font-medium mt-1">Jumlah Donatur</div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-outline-variant/20 text-center">
                <div className="text-3xl font-bold text-secondary">Rp 760.000</div>
                <div className="text-xs text-on-surface-variant font-medium mt-1">Rata-rata Donasi</div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-outline-variant/20 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-surface-container-high">
                  <tr>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Donatur</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Kampanye</th>
                    <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Jumlah</th>
                    <th className="text-right px-6 py-3 font-label-lg text-xs text-on-surface-variant">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {donasiList.map((d) => (
                    <tr key={d.id} className="border-t border-outline-variant/15 hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4 font-bold text-primary">{d.donor}</td>
                      <td className="px-6 py-4 text-on-surface-variant">{d.campaign}</td>
                      <td className="px-6 py-4 text-secondary font-bold">Rp {d.amount.toLocaleString('id-ID')}</td>
                      <td className="px-6 py-4 text-right text-on-surface-variant">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
