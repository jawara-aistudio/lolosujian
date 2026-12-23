'use client';

import React, { useState } from 'react';
import { CPNS_MATERIALS, CpnsMaterialTopic } from '@/data/cpnsData';
import { useSubscription } from '@/context/SubscriptionContext';
import { BookOpen, Lock, Sparkles, Layers, Clock, Tag, X, ChevronRight, CheckCircle2, Bookmark } from 'lucide-react';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';

interface CpnsMateriViewProps {
  onOpenFlashcards: () => void;
}

export function CpnsMateriView({ onOpenFlashcards }: CpnsMateriViewProps) {
  const { canAccess, openUpgradeModal } = useSubscription();
  const [filter, setFilter] = useState<'ALL' | 'TWK' | 'TIU' | 'TKP'>('ALL');
  const [activeMaterial, setActiveMaterial] = useState<CpnsMaterialTopic | null>(null);

  const filteredMaterials = CPNS_MATERIALS.filter((m) => {
    if (filter === 'ALL') return true;
    return m.category === filter;
  });

  const handleCardClick = (mat: CpnsMaterialTopic) => {
    if (canAccess(mat.requiredTier)) {
      setActiveMaterial(mat);
    } else {
      openUpgradeModal(mat.requiredTier === 'vip' ? 'vip_all' : 'pro_cpns');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Header Banner & Flashcard Callout */}
      <div className="card-elevated rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden bg-white">
        <div className="max-w-xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200/60">
            <Bookmark className="w-3.5 h-3.5" />
            RINGKASAN TEORI & FORMULA CEPAT
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Modul Pembelajaran & Trik Kilat SKD 2026
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Kumpulan rangkuman butir Pancasila, pasal amendemen UUD 1945, rumus kilat aljabar & deret TIU, serta pembongkaran pola pikir ASN BerAKHLAK untuk skor maksimal TKP.
          </p>
        </div>

        {/* Leitner Box Flashcard Hero Card */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-5 text-white shrink-0 w-full md:w-80 shadow-md shadow-amber-500/20 space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-white/20 backdrop-blur-xs">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-bold text-sm">Flashcard Leitner Box</h4>
              <p className="text-[11px] text-amber-100">Spaced Repetition Hafalan</p>
            </div>
          </div>
          <p className="text-xs text-amber-50 leading-relaxed">
            Metode kartu bolak-balik terbukti 3x lebih cepat untuk menghafal pasal UUD dan trik hitung aljabar.
          </p>
          <button
            onClick={onOpenFlashcards}
            className="w-full py-2.5 px-4 bg-white hover:bg-amber-50 text-amber-950 font-black text-xs rounded-xl shadow-xs transition-all hover:scale-[1.02] active:scale-95"
          >
            Buka Kartu Hafalan Sekarang →
          </button>
        </div>
      </div>

      {/* 2. Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              filter === cat
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            {cat === 'ALL' ? 'Semua Subtes' : `Modul ${cat}`}
          </button>
        ))}
      </div>

      {/* 3. Material Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMaterials.map((mat) => {
          const isUnlocked = canAccess(mat.requiredTier);

          return (
            <div
              key={mat.id}
              onClick={() => handleCardClick(mat)}
              className={`card-elevated rounded-3xl p-6 flex flex-col justify-between cursor-pointer transition-all ${
                isUnlocked
                  ? 'bg-white hover:border-blue-400'
                  : 'bg-slate-50/70 opacity-90 hover:border-amber-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-black uppercase ${
                        mat.category === 'TWK'
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : mat.category === 'TIU'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {mat.category}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {mat.readTimeMinutes} menit baca
                    </span>
                  </div>

                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Terbuka
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-200">
                      <Lock className="w-3 h-3 text-amber-700" />
                      {mat.requiredTier.toUpperCase()}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-snug">
                  {mat.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {mat.summary}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {mat.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-lg font-medium"
                    >
                      <Tag className="w-3 h-3 text-slate-400" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                {isUnlocked ? (
                  <span className="text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
                    <span>Baca Modul Lengkap</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                ) : (
                  <span className="text-amber-700 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Buka Akses dengan PRO CPNS
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Reader Modal */}
      {activeMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="px-3 py-1 rounded-xl text-xs font-black uppercase bg-blue-100 text-blue-800">
                  {activeMaterial.category}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-2">
                  {activeMaterial.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveMaterial(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-2xl text-xs text-blue-950 font-medium">
                <strong className="block mb-1 text-blue-900 font-bold">💡 Intisari Materi:</strong>
                {activeMaterial.summary}
              </div>

              <div className="prose prose-slate max-w-none prose-sm leading-relaxed">
                <KaTeXRenderer content={activeMaterial.contentMarkdown} />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={() => setActiveMaterial(null)}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
              >
                Selesai Membaca
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
