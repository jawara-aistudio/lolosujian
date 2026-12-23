'use client';

import React, { useEffect, useState } from 'react';
import { Users, FileQuestion, BarChart2, TrendingUp, ArrowUpRight, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface Stats {
  totalUsers: number;
  totalAttempts: number;
  avgScore: number;
  tiers: { free: number; pro_cpns: number; vip_all: number };
  recentActivity: { total_score: number; created_at: string }[];
}

function StatCard({ label, value, sub, icon: Icon, color, href }: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; color: string; href?: string;
}) {
  const inner = (
    <div className={`bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 hover:shadow-md transition group`}>
      <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center shrink-0`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-slate-500">{label}</div>
        <div className="text-2xl font-black text-slate-900 mt-0.5">{value}</div>
        {sub && <div className="text-xs text-slate-400 mt-0.5">{sub}</div>}
      </div>
      {href && <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition shrink-0 mt-1" />}
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(r => r.json())
      .then(d => {
        if (d.error) setError(d.error);
        else setStats(d);
      })
      .catch(() => setError('Gagal memuat statistik'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Ringkasan performa platform Lolos Ujian</p>
      </div>

      {/* Stats grid */}
      {loading ? (
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" /> Memuat statistik...
        </div>
      ) : error ? (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      ) : stats ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Pengguna" value={stats.totalUsers.toLocaleString('id')} sub="Semua tier" icon={Users} color="bg-blue-600" href="/admin/users" />
            <StatCard label="Total Tryout Dikerjakan" value={stats.totalAttempts.toLocaleString('id')} sub="Semua sesi" icon={BarChart2} color="bg-indigo-600" href="/admin/hasil" />
            <StatCard label="Rata-rata Skor SKD" value={stats.avgScore} sub="7 sesi terakhir" icon={TrendingUp} color="bg-emerald-600" />
            <StatCard label="User PRO + VIP" value={(stats.tiers.pro_cpns + stats.tiers.vip_all).toLocaleString('id')} sub={`PRO: ${stats.tiers.pro_cpns} · VIP: ${stats.tiers.vip_all}`} icon={FileQuestion} color="bg-amber-500" />
          </div>

          {/* Tier breakdown */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Distribusi Tier Pengguna</h2>
            <div className="space-y-3">
              {[
                { label: 'Free', count: stats.tiers.free, total: stats.totalUsers, color: 'bg-slate-400' },
                { label: 'PRO CPNS', count: stats.tiers.pro_cpns, total: stats.totalUsers, color: 'bg-blue-600' },
                { label: 'VIP All-Access', count: stats.tiers.vip_all, total: stats.totalUsers, color: 'bg-amber-500' },
              ].map(({ label, count, total, color }) => {
                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={label} className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span className="font-semibold">{label}</span>
                      <span>{count} pengguna ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Aktivitas Tryout Terbaru</h2>
            {stats.recentActivity.length === 0 ? (
              <p className="text-xs text-slate-400">Belum ada data tryout.</p>
            ) : (
              <div className="space-y-2">
                {stats.recentActivity.map((a, i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-slate-50 last:border-0">
                    <span className="text-slate-500 text-xs">{new Date(a.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    <span className={`font-bold text-sm ${a.total_score >= 311 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {a.total_score} poin {a.total_score >= 311 ? '✓' : '✗'}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <Link href="/admin/hasil" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900 transition">
              Lihat semua hasil <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </>
      ) : null}
    </div>
  );
}
