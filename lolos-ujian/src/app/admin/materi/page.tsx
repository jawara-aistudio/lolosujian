'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, AlertCircle, BookOpen, FileText, Layers } from 'lucide-react';

interface ModulInfo {
  id: string;
  title: string;
  category: string;
  content_count: number;
  description: string;
}

export default function AdminMateriPage() {
  const [modules, setModules] = useState<ModulInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error] = useState('');

  // Placeholder content — will be replaced by real API when materi table is implemented
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setModules([
        { id: 'twk-pancasila', title: 'Pancasila & Ideologi Negara', category: 'TWK', content_count: 12, description: 'Sejarah, butir pengamalan, dan implementasi Pancasila sebagai dasar negara.' },
        { id: 'twk-uud', title: 'UUD 1945 & Amandemen', category: 'TWK', content_count: 18, description: 'Pasal-pasal penting UUD 1945 beserta empat amandemennya.' },
        { id: 'twk-bnkri', title: 'Bela Negara & NKRI', category: 'TWK', content_count: 8, description: 'Konsep bela negara, wawasan nusantara, dan ketahanan nasional.' },
        { id: 'tiu-verbal', title: 'Penalaran Verbal & Analogi', category: 'TIU', content_count: 10, description: 'Sinonim, antonim, analogi kata, dan penalaran verbal tingkat tinggi.' },
        { id: 'tiu-numerik', title: 'Numerik & Aljabar Cepat', category: 'TIU', content_count: 15, description: 'Trik hitung cepat aritmatika, pecahan, persentase, dan aljabar.' },
        { id: 'tiu-figural', title: 'Penalaran Figural & Pola', category: 'TIU', content_count: 8, description: 'Pola gambar, matriks figural, dan rotasi ruang.' },
        { id: 'tkp-akhlak', title: 'BerAKHLAK & Core Values ASN', category: 'TKP', content_count: 20, description: 'Panduan lengkap nilai BerAKHLAK dan aplikasi situasional di tempat kerja.' },
        { id: 'tkp-pelayanan', title: 'Orientasi Pelayanan Publik', category: 'TKP', content_count: 10, description: 'Prinsip-prinsip pelayanan prima dan etika birokrasi.' },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const catColors: Record<string, string> = {
    TWK: 'bg-blue-50 text-blue-700 border-blue-200',
    TIU: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    TKP: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  const catIcons: Record<string, React.ElementType> = {
    TWK: FileText,
    TIU: Layers,
    TKP: BookOpen,
  };

  const groups = ['TWK', 'TIU', 'TKP'].map(cat => ({
    cat,
    items: modules.filter(m => m.category === cat),
  }));

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Konten Materi</h1>
        <p className="text-sm text-slate-500 mt-0.5">Kelola modul materi pembelajaran untuk peserta</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" /> Memuat modul materi...
        </div>
      ) : (
        <div className="space-y-8">
          {groups.map(({ cat, items }) => {
            const CatIcon = catIcons[cat];
            return (
              <div key={cat}>
                <div className="flex items-center gap-2 mb-4">
                  <CatIcon className="w-5 h-5 text-slate-600" />
                  <h2 className="text-base font-black text-slate-900">{cat}</h2>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${catColors[cat]}`}>{items.length} modul</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map(m => (
                    <div key={m.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 hover:shadow-md transition">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-slate-900 text-sm leading-tight">{m.title}</h3>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 border ${catColors[cat]}`}>{cat}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{m.description}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-xs text-slate-400">{m.content_count} sub-topik</span>
                        <button className="text-xs font-bold text-blue-700 hover:text-blue-900 transition">Edit Konten</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
