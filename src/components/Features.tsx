'use client';

/**
 * FEATURE 2: Bento-to-Accordion Wrapper with State Persistence
 * - Desktop: Bento grid, hover sets active index in ref (zero re-renders)
 * - Mobile: Accordion via WAAPI animations
 * - Context transfer: active bento index → open accordion panel on resize
 * - Zero external libraries — native CSS transitions + WAAPI only
 */

import { useRef, useEffect, useCallback } from 'react';
import styles from './Features.module.css';

const FEATURES = [
  {
    id: 0,
    title: 'Intelligent Pipelines',
    description: 'Define complex multi-step data flows in YAML or our visual builder. NeuralFlow automatically optimises execution order and parallelism.',
    svgSrc: '/svgs/arrow-path.svg',
    size: 'wide',
  },
  {
    id: 1,
    title: 'Real-time Analytics',
    description: 'Stream metrics, latency charts, and anomaly alerts in under 50ms. Your ops team sees everything, instantly.',
    svgSrc: '/svgs/chart-pie.svg',
    size: 'normal',
  },
  {
    id: 2,
    title: 'Model Governance',
    description: 'Version, audit, and roll back any model deployment. Full lineage tracking baked in — no extra tooling required.',
    svgSrc: '/svgs/cog-8-tooth.svg',
    size: 'normal',
  },
  {
    id: 3,
    title: 'Universal Connectors',
    description: 'Native integrations with Kafka, S3, Snowflake, BigQuery, Postgres, REST, and 200+ more. Connect in minutes.',
    svgSrc: '/svgs/link-solid.svg',
    size: 'normal',
  },
  {
    id: 4,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II, HIPAA, GDPR compliant. End-to-end encryption, role-based access, and VPC isolation out of the box.',
    svgSrc: '/svgs/cube-16-solid.svg',
    size: 'wide',
  },
];

const MOBILE_BREAKPOINT = 768;
const SVG_FILTER = 'invert(72%) sepia(80%) saturate(500%) hue-rotate(5deg) brightness(105%)';

export default function Features() {
  const activeIndexRef = useRef<number>(-1);
  const isMobileRef   = useRef<boolean>(false);

  const setBentoActive = useCallback((idx: number) => {
    activeIndexRef.current = idx;
    document.querySelectorAll<HTMLElement>('[data-bento-idx]').forEach(el => {
      el.setAttribute('data-bento-active', String(Number(el.dataset.bentoIdx) === idx));
    });
  }, []);

  const openAccordion = useCallback((idx: number, smooth = true) => {
    activeIndexRef.current = idx;
    document.querySelectorAll<HTMLElement>('[data-acc-idx]').forEach(el => {
      const i       = Number(el.dataset.accIdx);
      const content = el.querySelector<HTMLElement>('[data-acc-content]');
      const arrow   = el.querySelector<HTMLElement>('[data-acc-arrow]');
      const isOpen  = i === idx;
      el.setAttribute('data-acc-open', String(isOpen));
      if (content) {
        if (isOpen) {
          const target = content.scrollHeight;
          if (smooth) {
            content.animate(
              [{ maxHeight: '0px', opacity: '0' }, { maxHeight: `${target}px`, opacity: '1' }],
              { duration: 350, easing: 'cubic-bezier(0.45,0,0.55,1)', fill: 'forwards' }
            );
          } else {
            content.style.maxHeight = `${target}px`;
            content.style.opacity   = '1';
          }
        } else {
          if (smooth) {
            content.animate(
              [{ maxHeight: `${content.scrollHeight}px`, opacity: '1' }, { maxHeight: '0px', opacity: '0' }],
              { duration: 300, easing: 'cubic-bezier(0.45,0,0.55,1)', fill: 'forwards' }
            );
          } else {
            content.style.maxHeight = '0px';
            content.style.opacity   = '0';
          }
        }
      }
      if (arrow) arrow.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  }, []);

  const toggleAccordion = useCallback((idx: number) => {
    const next = activeIndexRef.current === idx ? -1 : idx;
    openAccordion(next);
  }, [openAccordion]);

  useEffect(() => {
    isMobileRef.current = window.innerWidth <= MOBILE_BREAKPOINT;
    const onResize = () => {
      const wasMobile = isMobileRef.current;
      const isMobile  = window.innerWidth <= MOBILE_BREAKPOINT;
      if (wasMobile === isMobile) return;
      isMobileRef.current = isMobile;
      const savedIdx = activeIndexRef.current;
      if (isMobile && savedIdx >= 0) {
        requestAnimationFrame(() => openAccordion(savedIdx, true));
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [openAccordion]);

  return (
    <section id="features" className={styles.section} aria-labelledby="features-heading">
      <div className="container">
        <header className={styles.header}>
          <div className="section-label">Platform Features</div>
          <h2 id="features-heading" className={styles.heading}>
            Everything you need to<br />
            <span className="gradient-text">automate at scale.</span>
          </h2>
        </header>

        {/* ── BENTO (Desktop) ── */}
        <div className={styles.bento} role="list" aria-label="Platform features">
          {FEATURES.map(f => (
            <article
              key={f.id}
              data-bento-idx={f.id}
              data-bento-active="false"
              className={`glass-card ${styles.bentoCard} ${f.size === 'wide' ? styles.bentoWide : ''}`}
              onMouseEnter={() => setBentoActive(f.id)}
              onMouseLeave={() => setBentoActive(-1)}
              onFocus={() => setBentoActive(f.id)}
              onBlur={() => setBentoActive(-1)}
              tabIndex={0}
              role="listitem"
              aria-label={f.title}
            >
              <div className={styles.bentoIcon}>
                <img src={f.svgSrc} width="22" height="22" alt="" aria-hidden="true"
                     style={{ filter: SVG_FILTER }} />
              </div>
              <h3 className={styles.bentoTitle}>{f.title}</h3>
              <p className={styles.bentoDesc}>{f.description}</p>
            </article>
          ))}
        </div>

        {/* ── ACCORDION (Mobile) ── */}
        <div className={styles.accordion} role="list" aria-label="Platform features">
          {FEATURES.map(f => (
            <div
              key={f.id}
              data-acc-idx={f.id}
              data-acc-open="false"
              className={styles.accItem}
              role="listitem"
            >
              <button
                className={styles.accHeader}
                onClick={() => toggleAccordion(f.id)}
                aria-expanded="false"
                aria-controls={`acc-content-${f.id}`}
                id={`acc-btn-${f.id}`}
              >
                <span className={styles.accIcon}>
                  <img src={f.svgSrc} width="18" height="18" alt="" aria-hidden="true"
                       style={{ filter: SVG_FILTER }} />
                </span>
                <span className={styles.accTitle}>{f.title}</span>
                <span data-acc-arrow className={styles.accArrow} aria-hidden="true">
                  <img src="/svgs/chevron-down.svg" width="16" height="16" alt=""
                       style={{ filter: 'invert(50%)' }} />
                </span>
              </button>
              <div
                id={`acc-content-${f.id}`}
                data-acc-content
                className={styles.accContent}
                role="region"
                aria-labelledby={`acc-btn-${f.id}`}
              >
                <p className={styles.accDesc}>{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
