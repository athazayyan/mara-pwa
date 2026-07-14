import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SellerDashboard() {
  const [showAddProduk, setShowAddProduk] = useState(false);

  const produkList = [
    { id: 1, name: "Premium Keumamah", price: 75000, stock: 120, sold: 89, status: "Aktif" },
    { id: 2, name: "Kopi Gayo Organik", price: 95000, stock: 56, sold: 234, status: "Aktif" },
    { id: 3, name: "Sirup Mangrove", price: 45000, stock: 0, sold: 178, status: "Habis" },
    { id: 4, name: "Sabun Rumput Laut", price: 35000, stock: 88, sold: 145, status: "Aktif" },
  ];

  const orderList = [
    { id: 1, buyer: "Ahmad Rizki", product: "Premium Keumamah", qty: 2, total: 150000, status: "Dikirim", date: "14 Jul 2026" },
    { id: 2, buyer: "Siti Fatimah", product: "Kopi Gayo Organik", qty: 1, total: 95000, status: "Diproses", date: "14 Jul 2026" },
    { id: 3, buyer: "Budi Santoso", product: "Sabun Rumput Laut", qty: 5, total: 175000, status: "Selesai", date: "13 Jul 2026" },
  ];

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">
      {/* Dashboard Header */}
      <section className="bg-primary text-white py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-secondary-fixed">storefront</span>
                <span className="font-label-lg text-secondary-fixed uppercase tracking-widest text-xs">Seller Panel</span>
              </div>
              <h1 className="font-headline-lg text-3xl font-bold">Dashboard Penjual</h1>
              <p className="text-primary-fixed-dim mt-1 text-sm">Kelola produk dan pantau pesanan pelanggan Anda.</p>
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
              <span className="material-symbols-outlined text-secondary text-2xl">inventory_2</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{produkList.length}</div>
              <div className="text-xs text-on-surface-variant font-medium">Total Produk</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">shopping_bag</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">646</div>
              <div className="text-xs text-on-surface-variant font-medium">Total Terjual</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">payments</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">Rp 12.4M</div>
              <div className="text-xs text-on-surface-variant font-medium">Pendapatan</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-outline-variant/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">local_shipping</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{orderList.length}</div>
              <div className="text-xs text-on-surface-variant font-medium">Pesanan Aktif</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop py-8 space-y-8">
        
        {/* Produk */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-xl text-primary font-bold">Produk Saya</h3>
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
                  <option>Produk Pesisir</option>
                  <option>Makanan Olahan</option>
                  <option>Kerajinan Tangan</option>
                  <option>Produk Herbal</option>
                </select>
                <textarea className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary outline-none text-sm md:col-span-2" rows={3} placeholder="Deskripsi produk..." />
                <input type="file" className="w-full px-4 py-3 rounded-lg border border-outline-variant/40 bg-surface-container-lowest text-sm" />
              </div>
              <div className="flex gap-3 mt-4">
                <button className="px-6 py-2.5 bg-primary text-white rounded-lg font-label-lg text-xs hover:bg-primary-container transition-all">Tambahkan</button>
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
                  <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Status</th>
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
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${p.status === 'Aktif' ? 'bg-secondary/10 text-secondary' : 'bg-error-container text-on-error-container'}`}>{p.status}</span>
                    </td>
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

        {/* Pesanan */}
        <div>
          <h3 className="font-headline-md text-xl text-primary font-bold mb-6">Pesanan Terbaru</h3>
          <div className="bg-white rounded-xl border border-outline-variant/20 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-surface-container-high">
                <tr>
                  <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Pembeli</th>
                  <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Produk</th>
                  <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Qty</th>
                  <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Total</th>
                  <th className="text-left px-6 py-3 font-label-lg text-xs text-on-surface-variant">Status</th>
                  <th className="text-right px-6 py-3 font-label-lg text-xs text-on-surface-variant">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {orderList.map((o) => (
                  <tr key={o.id} className="border-t border-outline-variant/15 hover:bg-surface-container-low transition-colors">
                    <td className="px-6 py-4 font-bold text-primary">{o.buyer}</td>
                    <td className="px-6 py-4 text-on-surface-variant">{o.product}</td>
                    <td className="px-6 py-4 text-on-surface-variant">{o.qty}</td>
                    <td className="px-6 py-4 text-secondary font-bold">Rp {o.total.toLocaleString('id-ID')}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        o.status === 'Selesai' ? 'bg-secondary/10 text-secondary' : 
                        o.status === 'Dikirim' ? 'bg-primary-fixed text-primary' :
                        'bg-surface-container-highest text-on-surface-variant'
                      }`}>{o.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right text-on-surface-variant">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
