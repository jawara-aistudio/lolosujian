export type UserTier = 'free' | 'pro_cpns' | 'vip_all';

export interface SubscriptionInfo {
  tier: UserTier;
  tierName: string;
  expiresAt: string | null; // ISO Date or null for lifetime/free
  features: string[];
}

export interface PricingPlan {
  id: UserTier;
  badge?: string;
  name: string;
  tagline: string;
  priceFormatted: string;
  originalPriceFormatted?: string;
  periodText: string;
  popular?: boolean;
  features: { text: string; included: boolean }[];
  ctaText: string;
}
