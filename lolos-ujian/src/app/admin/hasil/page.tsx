'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Loader2, AlertCircle, ChevronLeft, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';

interface ResultRow {
  id: string;
  total_score: number;
  twk_score: number;
  tiu_score: number;
  tkp_score: number;
  is_passed_all: boolean;
  is_passed_twk: boolean;
  is_passed_tiu: boolean;
  is_passed_tkp: boolean;
  created_at: string;
  package_id: string;
  profiles: { full_name: string; email: string } | null;
}

export default function AdminHasilPage() {
  const [results, setResults] = useState<ResultRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const pageSize = 20;

  const fetchData = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const r = await fetch(`/api/admin/hasil?page=${page}`);
      const d = await r.json();
      if (d.error) setError(d.error);
      else { setResults(d.results); setTotal(d.total); }
    } catch { setError('Gagal memuat data hasil'); }
    finally { setLoading(false); }
  }, [page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const totalPages = Math.ceil(total / pageSize);

  // Stats
  const passed = results.filter(r => r.is_passed_all).length;
  const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + r.total_score, 0) / results.length) : 0;

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Hasil & Skor</h1>
        <p className="text-sm text-slate-500 mt-0.5">{total.toLocaleString('id')} sesi tryout tercatat</p>
      </div>

      {/* Quick stats */}
      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs text-slate-500 font-semibold">Rata-rata Skor</div>
            <div className="text-3xl font-black text-slate-900 mt-1">{avgScore}</div>
            <div className="text-xs text-slate-400 mt-0.5">halaman ini ({results.length} data)</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs text-slate-500 font-semibold">Lulus (3 PG terpenuhi)</div>
            <div className="text-3xl font-black text-emerald-600 mt-1">{passed}</div>
            <div className="text-xs text-slate-400 mt-0.5">dari {results.length} sesi</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs text-slate-500 font-semibold">Tingkat Kelulusan</div>
            <div className="text-3xl font-black text-blue-700 mt-1">
              {results.length > 0 ? Math.round((passed / results.length) * 100) : 0}%
            </div>
            <div className="text-xs text-slate-400 mt-0.5">halaman ini</div>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left text-xs font-bold text-slate-500 px-5 py-3">Peserta</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Paket</th>
                <th className="text-center text-xs font-bold text-slate-500 px-3 py-3">TWK</th>
                <th className="text-center text-xs font-bold text-slate-500 px-3 py-3">TIU</th>
                <th className="text-center text-xs font-bold text-slate-500 px-3 py-3">TKP</th>
                <th className="text-center text-xs font-bold text-slate-500 px-3 py-3">Total</th>
                <th className="text-center text-xs font-bold text-slate-500 px-3 py-3">Status</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} className="text-center py-12 text-slate-400 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2" />Memuat...
                </td></tr>
              ) : results.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-12 text-slate-400 text-xs">Belum ada data hasil tryout.</td></tr>
              ) : results.map(r => (
                <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-slate-900 text-xs">{r.profiles?.full_name || 'Anonim'}</div>
                    <div className="text-[11px] text-slate-400">{r.profiles?.email || '—'}</div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-500 font-mono">{r.package_id}</td>
                  <td className={`px-3 py-3.5 text-center text-xs font-bold ${r.is_passed_twk ? 'text-emerald-600' : 'text-rose-600'}`}>{r.twk_score}</td>
                  <td className={`px-3 py-3.5 text-center text-xs font-bold ${r.is_passed_tiu ? 'text-emerald-600' : 'text-rose-600'}`}>{r.tiu_score}</td>
                  <td className={`px-3 py-3.5 text-center text-xs font-bold ${r.is_passed_tkp ? 'text-emerald-600' : 'text-rose-600'}`}>{r.tkp_score}</td>
                  <td className="px-3 py-3.5 text-center">
                    <span className={`font-black text-sm ${r.is_passed_all ? 'text-emerald-600' : 'text-rose-600'}`}>{r.total_score}</span>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    {r.is_passed_all
                      ? <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full"><TrendingUp className="w-3 h-3" />LULUS</span>
                      : <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full"><TrendingDown className="w-3 h-3" />TIDAK</span>
                    }
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-400">
                    {new Date(r.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 text-xs text-slate-500">
            <span>Halaman {page} dari {totalPages} · {total} sesi</span>
            <div className="flex gap-1.5">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 transition">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 transition">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
