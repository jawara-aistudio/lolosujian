'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Search, Plus, Pencil, Trash2, Loader2, AlertCircle, ChevronLeft, ChevronRight, X, Check } from 'lucide-react';

interface QuestionRow {
  id: string;
  number: number;
  category: string;
  sub_category: string;
  question_text: string;
  created_at: string;
}

const CATEGORIES = ['', 'TWK', 'TIU', 'TKP'];
const CAT_COLORS: Record<string, string> = {
  TWK: 'bg-blue-100 text-blue-700',
  TIU: 'bg-indigo-100 text-indigo-700',
  TKP: 'bg-emerald-100 text-emerald-700',
};

function ConfirmDelete({ onConfirm, onCancel, loading }: { onConfirm: () => void; onCancel: () => void; loading: boolean }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onCancel}>
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-slate-900 text-base">Hapus soal ini?</h3>
        <p className="text-sm text-slate-500 mt-2">Tindakan ini tidak bisa dibatalkan.</p>
        <div className="flex gap-2 mt-5">
          <button onClick={onCancel} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition">Batal</button>
          <button onClick={onConfirm} disabled={loading} className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white rounded-xl text-sm font-bold transition flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />} Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminSoalPage() {
  const [questions, setQuestions] = useState<QuestionRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const pageSize = 20;

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q), 400);
    return () => clearTimeout(t);
  }, [q]);

  const fetchSoal = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const params = new URLSearchParams({ page: String(page), q: debouncedQ, category });
      const r = await fetch(`/api/admin/soal?${params}`);
      const d = await r.json();
      if (d.error) setError(d.error);
      else { setQuestions(d.questions); setTotal(d.total); }
    } catch { setError('Gagal memuat soal'); }
    finally { setLoading(false); }
  }, [page, debouncedQ, category]);

  useEffect(() => { fetchSoal(); }, [fetchSoal]);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const r = await fetch('/api/admin/soal', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteId }),
      });
      const d = await r.json();
      if (d.success) { setDeleteId(null); fetchSoal(); }
      else setError(d.error);
    } catch { setError('Gagal menghapus soal'); }
    finally { setDeleting(false); }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      {deleteId && <ConfirmDelete onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleting} />}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Bank Soal</h1>
          <p className="text-sm text-slate-500 mt-0.5">{total.toLocaleString('id')} soal tersedia</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-sm font-bold transition shadow-sm">
          <Plus className="w-4 h-4" /> Tambah Soal
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text" value={q} onChange={e => { setQ(e.target.value); setPage(1); }}
            placeholder="Cari teks soal..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>
        <select
          value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}
          className="text-sm border border-slate-200 rounded-xl px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Semua Kategori</option>
          <option value="TWK">TWK</option>
          <option value="TIU">TIU</option>
          <option value="TKP">TKP</option>
        </select>
      </div>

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
                <th className="text-left text-xs font-bold text-slate-500 px-5 py-3 w-14">No.</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3 w-20">Kategori</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Sub-Kategori</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Teks Soal (preview)</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3 w-20">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2" />Memuat...
                </td></tr>
              ) : questions.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400 text-xs">Tidak ada soal.</td></tr>
              ) : questions.map(qs => (
                <tr key={qs.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                  <td className="px-5 py-3.5 text-xs font-mono font-bold text-slate-500">{qs.number || '—'}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${CAT_COLORS[qs.category] || 'bg-slate-100 text-slate-600'}`}>
                      {qs.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-500">{qs.sub_category || '—'}</td>
                  <td className="px-4 py-3.5 text-xs text-slate-700 max-w-xs">
                    <div className="truncate">{qs.question_text}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteId(qs.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 text-xs text-slate-500">
            <span>Halaman {page} dari {totalPages} · {total} soal</span>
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
