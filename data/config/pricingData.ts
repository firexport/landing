import { webStoreUrl } from './webStore';

// The pricing section's numbers. Everything in words — plan names, feature lists, the Personal / Team labels — is in
// lib/i18n/messages (`home.pricing`).
//
// The plans are Free and Pro, for one person (Personal) or a team (Team).
// - Personal Pro is Lifetime: $19.9 once, one activation, with the 7-day refund.
// - Team Pro is $3.9 per member a month and not on sale yet: the card says "Coming soon" and has no checkout.
//
// The extension keeps its own table in firexport/entrypoints/background/analytics/pricing.ts (`PLAN_TERMS`,
// `LIST_PRICE_USD`) and ui/useUpgrade.ts (the activation limits). Change both together, and deploy a price only once
// Lemon Squeezy sells it.

/** Who the plans are for: the switch above the cards. The first is selected at first. */
export type PlanAudience = 'personal' | 'team';
export const PLAN_AUDIENCES: PlanAudience[] = ['personal', 'team'];

export type ProPlan = {
  price: string;
  /** Where the button goes, or null while the plan isn't on sale ("Coming soon"). */
  href: string | null;
  /** `per-member-month` prices are per member per month; `once` is a one-time payment. */
  billing: 'once' | 'per-member-month';
  /** How many browser-linked accounts one license activates. */
  activationLimit?: number;
  /** Whether it comes with the 7-day refund (`home.pricing.pro.refundPolicy`). */
  refundable?: boolean;
};

export const FREE_PLAN = {
  price: '$0',
  href: webStoreUrl('pricing'),
};

export const PRO_PLANS: Record<PlanAudience, ProPlan> = {
  personal: {
    price: '$19.9',
    href: 'https://firexport.lemonsqueezy.com/',
    billing: 'once',
    activationLimit: 1,
    refundable: true,
  },
  team: {
    price: '$3.9',
    href: null,
    billing: 'per-member-month',
  },
};
