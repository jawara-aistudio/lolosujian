'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  LayoutDashboard,
  Users,
  FileQuestion,
  PackageSearch,
  BarChart2,
  BookOpen,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/users',      icon: Users,           label: 'Pengguna' },
  { href: '/admin/soal',       icon: FileQuestion,    label: 'Bank Soal' },
  { href: '/admin/tryout',     icon: PackageSearch,   label: 'Paket Tryout' },
  { href: '/admin/hasil',      icon: BarChart2,       label: 'Hasil & Skor' },
  { href: '/admin/materi',     icon: BookOpen,        label: 'Konten Materi' },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-56'} shrink-0 bg-slate-900 text-white min-h-screen flex flex-col transition-all duration-200 relative z-10`}>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-slate-800 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center font-black text-sm shrink-0">LU</div>
        {!collapsed && (
          <div>
            <div className="text-sm font-bold text-white leading-tight">Lolos Ujian</div>
            <div className="text-[10px] text-slate-400 font-semibold">Admin Panel</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 space-y-0.5 px-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                active
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              } ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 pb-4 space-y-1 border-t border-slate-800 pt-3">
        <div className={`flex items-center gap-2 px-3 py-2 ${collapsed ? 'justify-center' : ''}`}>
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          {!collapsed && <span className="text-[10px] text-emerald-400 font-bold">Admin Verified</span>}
        </div>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-red-900/40 hover:text-red-300 transition ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Keluar</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(v => !v)}
        className="absolute -right-3 top-20 w-6 h-6 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center shadow-md transition"
      >
        {collapsed
          ? <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          : <ChevronLeft className="w-3.5 h-3.5 text-slate-300" />
        }
      </button>
    </aside>
  );
}
