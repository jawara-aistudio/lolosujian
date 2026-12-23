'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserTier } from '@/types/subscription';

interface SubscriptionContextType {
  tier: UserTier;
  isPro: boolean;
  isVip: boolean;
  canAccess: (requiredLevel: 'free' | 'pro' | 'vip') => boolean;
  upgradeTier: (newTier: UserTier) => void;
  resetToFree: () => void;
  isUpgradeModalOpen: boolean;
  openUpgradeModal: (highlightTier?: UserTier) => void;
  closeUpgradeModal: () => void;
  targetTierToHighlight: UserTier;
}

const STORAGE_KEY = 'lolos_ujian_user_tier';

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [tier, setTier] = useState<UserTier>('free');
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [targetTierToHighlight, setTargetTierToHighlight] = useState<UserTier>('pro_cpns');

  useEffect(() => {
    const syncTier = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && (saved === 'free' || saved === 'pro_cpns' || saved === 'vip_all')) {
          setTier(saved as UserTier);
        } else {
          setTier('free');
        }
      } catch {
        // Ignore storage error
      }
    };

    syncTier();
    window.addEventListener('storage', syncTier);
    return () => window.removeEventListener('storage', syncTier);
  }, []);

  const upgradeTier = (newTier: UserTier) => {
    setTier(newTier);
    try {
      localStorage.setItem(STORAGE_KEY, newTier);
    } catch {
      // Ignore storage error
    }
  };

  const resetToFree = () => {
    setTier('free');
    try {
      localStorage.setItem(STORAGE_KEY, 'free');
    } catch {
      // Ignore
    }
  };

  const isPro = tier === 'pro_cpns' || tier === 'vip_all';
  const isVip = tier === 'vip_all';

  const canAccess = (requiredLevel: 'free' | 'pro' | 'vip'): boolean => {
    if (requiredLevel === 'free') return true;
    if (requiredLevel === 'pro') return isPro;
    if (requiredLevel === 'vip') return isVip;
    return false;
  };

  const openUpgradeModal = (highlightTier: UserTier = 'pro_cpns') => {
    setTargetTierToHighlight(highlightTier);
    setIsUpgradeModalOpen(true);
  };

  const closeUpgradeModal = () => {
    setIsUpgradeModalOpen(false);
  };

  return (
    <SubscriptionContext.Provider
      value={{
        tier,
        isPro,
        isVip,
        canAccess,
        upgradeTier,
        resetToFree,
        isUpgradeModalOpen,
        openUpgradeModal,
        closeUpgradeModal,
        targetTierToHighlight,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
