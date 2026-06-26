// ─── Pricing Matrix ────────────────────────────────────────────────────────────
// Base monthly rates in USD.
// Annual discount: flat 20% off.
// Regional tariff multipliers applied per currency.

export type BillingCycle = 'monthly' | 'annual';
export type Currency     = 'USD' | 'INR' | 'EUR';

export interface TierConfig {
  id:          string;
  name:        string;
  description: string;
  baseUSD:     number;          // base monthly price in USD
  highlight:   boolean;
  badge?:      string;
  features:    string[];
  cta:         string;
}

export interface CurrencyConfig {
  symbol:     string;
  tariff:     number;           // regional multiplier vs USD
  locale:     string;
}

// ── Tier definitions (base USD/month) ──────────────────────────────────────
export const TIERS: TierConfig[] = [
  {
    id:          'starter',
    name:        'Starter',
    description: 'Perfect for small teams exploring AI automation.',
    baseUSD:     29,
    highlight:   false,
    features: [
      '500K events / month',
      '3 active pipelines',
      'Standard models',
      'Email support',
      '99.5% SLA',
    ],
    cta: 'Get Started',
  },
  {
    id:          'pro',
    name:        'Pro',
    description: 'For growing teams with production workloads.',
    baseUSD:     99,
    highlight:   true,
    badge:       'Most Popular',
    features: [
      '10M events / month',
      'Unlimited pipelines',
      'Advanced AI models',
      'Priority support',
      '99.9% SLA',
      'Custom integrations',
    ],
    cta: 'Start Pro Trial',
  },
  {
    id:          'enterprise',
    name:        'Enterprise',
    description: 'Dedicated infrastructure for mission-critical data.',
    baseUSD:     349,
    highlight:   false,
    features: [
      'Unlimited events',
      'Unlimited pipelines',
      'Custom fine-tuned models',
      'Dedicated SRE team',
      '99.99% SLA',
      'Custom contracts',
      'On-prem option',
    ],
    cta: 'Contact Sales',
  },
];

// ── Currency configs ──────────────────────────────────────────────────────
export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  USD: { symbol: '$',  tariff: 1.00,  locale: 'en-US' },
  INR: { symbol: '₹',  tariff: 83.5,  locale: 'en-IN' },
  EUR: { symbol: '€',  tariff: 0.92,  locale: 'de-DE' },
};

// ── Computation function (pure, no side-effects) ──────────────────────────
export const ANNUAL_DISCOUNT = 0.20;

export function computePrice(
  baseUSD:  number,
  cycle:    BillingCycle,
  currency: Currency
): { monthly: number; total: number; formatted: string } {
  const cfg = CURRENCIES[currency];
  const discounted = cycle === 'annual' ? baseUSD * (1 - ANNUAL_DISCOUNT) : baseUSD;
  const monthly    = discounted * cfg.tariff;
  const total      = cycle === 'annual' ? monthly * 12 : monthly;

  const formatted = new Intl.NumberFormat(cfg.locale, {
    style:                 'currency',
    currency,
    minimumFractionDigits: currency === 'INR' ? 0 : 0,
    maximumFractionDigits: currency === 'INR' ? 0 : 0,
  }).format(Math.round(monthly));

  return { monthly, total, formatted };
}
