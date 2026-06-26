'use client';

/**
 * FEATURE 1: Matrix-Driven Pricing & Performance-Isolated Currency Switcher
 *
 * State isolation guarantee:
 *  - Billing cycle and currency are stored in refs (not state) so React
 *    never triggers a parent re-render when they change.
 *  - Price strings are updated via direct DOM text node writes
 *    (data-price-id targeting), ensuring ZERO global re-renders.
 */

import { useRef, useCallback, useEffect } from 'react';
import {
  TIERS, CURRENCIES, computePrice,
  type BillingCycle, type Currency,
} from '@/lib/pricingMatrix';
import styles from './Pricing.module.css';

const CURRENCIES_LIST: Currency[] = ['USD', 'INR', 'EUR'];

export default function Pricing() {
  // Refs — no state, no re-renders
  const cycleRef    = useRef<BillingCycle>('monthly');
  const currencyRef = useRef<Currency>('USD');

  // ── DOM update: write only the targeted text nodes ──────────────────────
  const updatePrices = useCallback(() => {
    const cycle    = cycleRef.current;
    const currency = currencyRef.current;

    TIERS.forEach(tier => {
      const { formatted } = computePrice(tier.baseUSD, cycle, currency);

      // Target only the price text node
      const el = document.querySelector<HTMLElement>(`[data-price-id="${tier.id}"]`);
      if (el) el.textContent = formatted;

      // Update /mo or /mo (billed annually)
      const subEl = document.querySelector<HTMLElement>(`[data-price-sub="${tier.id}"]`);
      if (subEl) subEl.textContent = cycle === 'annual' ? '/ mo, billed annually' : '/ month';
    });

    // Update savings badge
    const savingsEl = document.querySelector<HTMLElement>('[data-savings-badge]');
    if (savingsEl) {
      savingsEl.style.display = cycle === 'annual' ? 'inline-flex' : 'none';
    }
  }, []);

  // ── Initial render of prices ─────────────────────────────────────────────
  useEffect(() => { updatePrices(); }, [updatePrices]);

  // ── Handlers — update ref + DOM, no setState ────────────────────────────
  const handleCycleToggle = useCallback((next: BillingCycle) => {
    if (cycleRef.current === next) return;
    cycleRef.current = next;

    // Reflect active state visually via data-attr (CSS-driven, no re-render)
    document.querySelectorAll<HTMLButtonElement>('[data-cycle-btn]').forEach(btn => {
      btn.setAttribute('data-active', String(btn.dataset.cycleBtn === next));
    });

    updatePrices();
  }, [updatePrices]);

  const handleCurrencyChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    currencyRef.current = e.target.value as Currency;
    updatePrices();
  }, [updatePrices]);

  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-heading">
      <div className="container">

        {/* Header */}
        <header className={styles.header}>
          <div className="section-label">Pricing</div>
          <h2 id="pricing-heading" className={styles.heading}>
            Simple, transparent<br />
            <span className="gradient-text">pricing.</span>
          </h2>
          <p className={styles.sub}>
            Start free. Scale as you grow. No hidden fees, no surprises.
          </p>
        </header>

        {/* Controls */}
        <div className={styles.controls} role="group" aria-label="Billing and currency controls">
          {/* Billing toggle */}
          <div className={styles.toggle} role="group" aria-label="Billing cycle">
            <button
              data-cycle-btn="monthly"
              data-active="true"
              className={styles.toggleBtn}
              onClick={() => handleCycleToggle('monthly')}
              aria-pressed="true"
            >
              Monthly
            </button>
            <button
              data-cycle-btn="annual"
              data-active="false"
              className={styles.toggleBtn}
              onClick={() => handleCycleToggle('annual')}
              aria-pressed="false"
            >
              Annual
            </button>
            <span
              data-savings-badge
              className={styles.savingsBadge}
              style={{ display: 'none' }}
              aria-live="polite"
            >
              <img src="/svgs/chevron-up.svg" width="12" height="12" alt="" aria-hidden="true" />
              Save 20%
            </span>
          </div>

          {/* Currency selector */}
          <label className={styles.currencyLabel}>
            <span className="sr-only">Select currency</span>
            <select
              className={styles.currencySelect}
              onChange={handleCurrencyChange}
              defaultValue="USD"
              aria-label="Currency"
            >
              {CURRENCIES_LIST.map(c => (
                <option key={c} value={c}>
                  {CURRENCIES[c].symbol} {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Tier cards */}
        <div className={styles.grid} role="list">
          {TIERS.map(tier => (
            <article
              key={tier.id}
              className={`glass-card ${styles.card} ${tier.highlight ? styles.cardHighlight : ''}`}
              role="listitem"
              aria-label={`${tier.name} plan`}
            >
              {tier.badge && (
                <div className={styles.badge} aria-label="Recommended plan">
                  {tier.badge}
                </div>
              )}

              <header className={styles.cardHeader}>
                <h3 className={styles.tierName}>{tier.name}</h3>
                <p className={styles.tierDesc}>{tier.description}</p>
              </header>

              <div className={styles.priceRow} aria-live="polite" aria-atomic="true">
                {/* data-price-id is the DOM target for isolated text node updates */}
                <strong
                  data-price-id={tier.id}
                  className={styles.price}
                  aria-label={`Price for ${tier.name}`}
                >
                  {/* Populated by updatePrices() on mount */}
                </strong>
                <span
                  data-price-sub={tier.id}
                  className={styles.priceSub}
                >
                  / month
                </span>
              </div>

              <a
                href="#"
                className={tier.highlight ? 'btn-primary' : 'btn-secondary'}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {tier.cta}
              </a>

              <ul className={styles.features} role="list" aria-label={`${tier.name} features`}>
                {tier.features.map(f => (
                  <li key={f} className={styles.feature}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" opacity="0.3"/>
                      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
