'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
import { UserTier } from '@/types/subscription';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  targetFormation?: string;
  participantNumber?: string;
}

export const DEMO_QC_ACCOUNTS = {
  free: {
    email: 'qa.free@lolosujian.com',
    password: 'LolosUjian2026!',
    fullName: 'Ahmad Jamaluddin (QA Free)',
    participantNumber: '2400010091',
    targetFormation: 'Kemenkumham - Penjaga Tahanan',
    tier: 'free' as UserTier,
    roleTitle: 'Peserta Reguler (Free Tier)',
    description: 'Akses Tryout Akbar, kisi-kisi resmi, dan materi dasar.',
  },
  pro: {
    email: 'qa.pro@lolosujian.com',
    password: 'LolosUjian2026!',
    fullName: 'Citra Lestari, S.Kom (QA Pro)',
    participantNumber: '2400010888',
    targetFormation: 'Kementerian Keuangan - Analis Kebijakan',
    tier: 'pro_cpns' as UserTier,
    roleTitle: 'Peserta Pro (Full Access)',
    description: 'Akses seluruh paket HOTS, AI Heatmap, dan Radar Formasi 3x.',
  },
  admin: {
    email: 'admin@lolosujian.com',
    password: 'AdminLolos2026!',
    fullName: 'Administrator QA & QC',
    participantNumber: '9900010001',
    targetFormation: 'BKN Pusat - Analis SDM Aparatur',
    tier: 'vip_all' as UserTier,
    roleTitle: 'Admin / Penguji Sistem',
    description: 'Akses penuh seluruh modul (CPNS, UTBK, BUMN) & bank soal.',
  },
};

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<{ error?: string; successMessage?: string }>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  loginAsDemoUser: (type: 'free' | 'pro' | 'admin') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_STORAGE_KEY = 'lolos_ujian_qa_demo_user';
const TIER_STORAGE_KEY = 'lolos_ujian_user_tier';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const supabase = createClient();

  const fetchProfile = async (currentUser: User) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .single();

      if (data && !error) {
        setProfile({
          id: currentUser.id,
          fullName: data.full_name || currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0] || 'Peserta CPNS',
          email: currentUser.email || '',
          avatarUrl: data.avatar_url || currentUser.user_metadata?.avatar_url,
          targetFormation: data.target_formation || 'Kemenkumham - Penjaga Tahanan',
          participantNumber: data.participant_number || '2400010091',
        });
      } else {
        setProfile({
          id: currentUser.id,
          fullName: currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0] || 'Peserta CPNS',
          email: currentUser.email || '',
          targetFormation: 'Formasi Umum BKN',
          participantNumber: '2400010091',
        });
      }
    } catch {
      // Fallback
      setProfile({
        id: currentUser.id,
        fullName: currentUser.email?.split('@')[0] || 'Peserta CPNS',
        email: currentUser.email || '',
        participantNumber: '2400010091',
      });
    }
  };

  const loginAsDemoUser = (type: 'free' | 'pro' | 'admin') => {
    const demo = DEMO_QC_ACCOUNTS[type];
    const demoUser = {
      id: `qa-${type}-user-id`,
      app_metadata: { provider: 'demo_qa' },
      user_metadata: { full_name: demo.fullName },
      aud: 'authenticated',
      created_at: new Date().toISOString(),
      email: demo.email,
    } as unknown as User;

    const demoProfile: UserProfile = {
      id: `qa-${type}-user-id`,
      fullName: demo.fullName,
      email: demo.email,
      targetFormation: demo.targetFormation,
      participantNumber: demo.participantNumber,
    };

    setUser(demoUser);
    setProfile(demoProfile);
    setIsAuthModalOpen(false);

    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify({ user: demoUser, profile: demoProfile, tier: demo.tier }));
      localStorage.setItem(TIER_STORAGE_KEY, demo.tier);
      window.dispatchEvent(new Event('storage'));
    } catch (e) {
      console.warn('Failed saving demo user to localStorage', e);
    }
  };

  useEffect(() => {
    // 1. Initial check (check demo session first)
    const checkInitialSession = async () => {
      try {
        const savedDemo = localStorage.getItem(DEMO_STORAGE_KEY);
        if (savedDemo) {
          try {
            const parsed = JSON.parse(savedDemo);
            if (parsed.user && parsed.profile) {
              setUser(parsed.user);
              setProfile(parsed.profile);
              setIsLoading(false);
              return;
            }
          } catch {}
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);
          await fetchProfile(session.user);
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (err) {
        console.warn('Supabase auth session check failed:', err);
      } finally {
        setIsLoading(false);
      }
    };

    checkInitialSession();

    // 2. Auth state change listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      // If a demo user is logged in, do not overwrite unless signed in externally
      if (localStorage.getItem(DEMO_STORAGE_KEY)) return;

      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user);
      } else {
        setUser(null);
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();

    // Check if it's one of the QC demo accounts
    if (trimmedEmail === DEMO_QC_ACCOUNTS.free.email) {
      loginAsDemoUser('free');
      return {};
    }
    if (trimmedEmail === DEMO_QC_ACCOUNTS.pro.email) {
      loginAsDemoUser('pro');
      return {};
    }
    if (trimmedEmail === DEMO_QC_ACCOUNTS.admin.email) {
      loginAsDemoUser('admin');
      return {};
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        return { error: error.message };
      }

      if (data.user) {
        localStorage.removeItem(DEMO_STORAGE_KEY);
        setUser(data.user);
        await fetchProfile(data.user);
        setIsAuthModalOpen(false);
      }

      return {};
    } catch (err: any) {
      return { error: err.message || 'Terjadi kesalahan saat masuk' };
    }
  };

  const signUpWithEmail = async (email: string, password: string, fullName: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) {
        return { error: error.message };
      }

      if (data.user && data.session) {
        localStorage.removeItem(DEMO_STORAGE_KEY);
        setUser(data.user);
        await fetchProfile(data.user);
        setIsAuthModalOpen(false);
        return { successMessage: 'Pendaftaran berhasil! Akun Anda telah aktif.' };
      }

      return {
        successMessage: 'Pendaftaran berhasil! Silakan periksa inbox email Anda untuk konfirmasi aktivasi akun.',
      };
    } catch (err: any) {
      return { error: err.message || 'Terjadi kesalahan saat pendaftaran' };
    }
  };

  const signInWithGoogle = async () => {
    try {
      localStorage.removeItem(DEMO_STORAGE_KEY);
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: typeof window !== 'undefined' ? `${window.location.origin}` : undefined,
        },
      });
    } catch (err) {
      console.error('Google sign in error:', err);
    }
  };

  const signOut = async () => {
    try {
      localStorage.removeItem(DEMO_STORAGE_KEY);
      localStorage.removeItem(TIER_STORAGE_KEY);
      window.dispatchEvent(new Event('storage'));
      await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        isAuthModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
        refreshProfile,
        loginAsDemoUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
