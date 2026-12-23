'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, AlertCircle, Plus, PackageSearch, FileQuestion } from 'lucide-react';

interface TryoutPackage {
  id: string;
  title: string;
  description: string;
  is_free: boolean;
  question_count: number;
  created_at: string;
}

export default function AdminTryoutPage() {
  const [packages, setPackages] = useState<TryoutPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch tryout packages from Supabase via admin API
    fetch('/api/admin/stats') // reuse stats endpoint, replace with actual tryout endpoint when available
      .then(() => {
        // Paket Tryout SKD resmi
        setPackages([
          { id: 'tryout-akbar-01', title: 'Tryout 1', description: '110 butir soal standar resmi BKN: TWK 30, TIU 35, TKP 45. Tersedia gratis.', is_free: true, question_count: 110, created_at: new Date().toISOString() },
          { id: 'tryout-prediksi-a', title: 'Tryout 2', description: '110 butir soal prediksi HOTS tingkat tinggi untuk peserta PRO.', is_free: false, question_count: 110, created_at: new Date().toISOString() },
          { id: 'tryout-prediksi-b', title: 'Tryout 3', description: '110 butir soal fokus pendalaman TKP BerAKHLAK untuk peserta PRO.', is_free: false, question_count: 110, created_at: new Date().toISOString() },
          { id: 'tryout-kedinasan-vip', title: 'Tryout 4', description: '110 butir soal master SKD sekolah kedinasan & STAN untuk VIP.', is_free: false, question_count: 110, created_at: new Date().toISOString() },
        ]);
      })
      .catch(() => setError('Gagal memuat paket tryout'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Paket Tryout</h1>
          <p className="text-sm text-slate-500 mt-0.5">Kelola paket soal yang tersedia untuk peserta</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-sm font-bold transition shadow-sm">
          <Plus className="w-4 h-4" /> Buat Paket Baru
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" /> Memuat paket...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map(pkg => (
            <div key={pkg.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 hover:shadow-md transition">
              <div className="flex items-start justify-between gap-2">
                <PackageSearch className="w-8 h-8 text-blue-600 shrink-0" />
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${pkg.is_free ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {pkg.is_free ? 'GRATIS' : 'PRO/VIP'}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm leading-tight">{pkg.title}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{pkg.description}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <FileQuestion className="w-3.5 h-3.5 text-slate-400" />
                  {pkg.question_count} soal
                </div>
                <button className="text-xs font-bold text-blue-700 hover:text-blue-900 transition">Edit</button>
              </div>
            </div>
          ))}

          {/* Add new placeholder */}
          <button className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 p-5 flex flex-col items-center justify-center gap-2 hover:border-blue-400 hover:bg-blue-50 transition text-slate-400 hover:text-blue-600 min-h-[160px]">
            <Plus className="w-6 h-6" />
            <span className="text-xs font-semibold">Buat Paket Baru</span>
          </button>
        </div>
      )}
    </div>
  );
}
