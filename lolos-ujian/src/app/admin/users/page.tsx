'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Search, Loader2, AlertCircle, ChevronLeft, ChevronRight, UserCheck, Shield } from 'lucide-react';

interface UserRow {
  id: string;
  full_name: string;
  email: string;
  subscription_tier: string;
  created_at: string;
  target_formation: string;
}

const TIER_LABELS: Record<string, { label: string; cls: string }> = {
  free:     { label: 'Free',      cls: 'bg-slate-100 text-slate-600' },
  pro_cpns: { label: 'PRO CPNS', cls: 'bg-blue-100 text-blue-700' },
  vip_all:  { label: 'VIP All',  cls: 'bg-amber-100 text-amber-700' },
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const pageSize = 20;

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q), 400);
    return () => clearTimeout(t);
  }, [q]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ page: String(page), q: debouncedQ });
      const r = await fetch(`/api/admin/users?${params}`);
      const d = await r.json();
      if (d.error) setError(d.error);
      else { setUsers(d.users); setTotal(d.total); }
    } catch { setError('Gagal memuat data pengguna'); }
    finally { setLoading(false); }
  }, [page, debouncedQ]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleTierChange = async (userId: string, tier: string) => {
    setUpdating(userId);
    try {
      const r = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, tier }),
      });
      const d = await r.json();
      if (d.success) {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, subscription_tier: tier } : u));
      }
    } catch { setError('Gagal update tier'); }
    finally { setUpdating(null); }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Pengguna</h1>
          <p className="text-sm text-slate-500 mt-0.5">{total.toLocaleString('id')} pengguna terdaftar</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={q}
          onChange={e => { setQ(e.target.value); setPage(1); }}
          placeholder="Cari nama atau email..."
          className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left text-xs font-bold text-slate-500 px-5 py-3">Nama / Email</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Formasi Target</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Tier</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Daftar</th>
                <th className="text-left text-xs font-bold text-slate-500 px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2" />Memuat...
                </td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400 text-xs">Tidak ada data.</td></tr>
              ) : users.map(u => {
                const tier = TIER_LABELS[u.subscription_tier] || TIER_LABELS.free;
                return (
                  <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-slate-900 text-sm">{u.full_name || '—'}</div>
                      <div className="text-xs text-slate-400">{u.email}</div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 max-w-[180px] truncate">{u.target_formation || '—'}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${tier.cls}`}>{tier.label}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-400">
                      {new Date(u.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3.5">
                      {updating === u.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                      ) : (
                        <select
                          value={u.subscription_tier || 'free'}
                          onChange={e => handleTierChange(u.id, e.target.value)}
                          className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        >
                          <option value="free">Free</option>
                          <option value="pro_cpns">PRO CPNS</option>
                          <option value="vip_all">VIP All-Access</option>
                        </select>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 text-xs text-slate-500">
            <span>Halaman {page} dari {totalPages}</span>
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
