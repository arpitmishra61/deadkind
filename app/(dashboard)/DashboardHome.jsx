"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import ImgWithFallback from "@/components/common/ImgWithFallback";
import { apiGet } from "@/lib/apiClient";
import { formatPriceINR } from "@/lib/format";
import DashboardHeader from "./DashboardHeader";
import OrbitCanvas from "./OrbitCanvas";
import styles from "./Dashboard.module.css";

const THEMES = {
  rebel: {
    theme: "rebel",
    label: "01ST COLLECTION",
    t1: "BEYOND THE",
    t2: "SYSTEM",
    subcategoryName: "BEYOND THE SYSTEM",
    planet: "/p1.png",
    planetClass: "planet-rebel",
    des: "A world beyond conformity <br/>This imagines a place beyond trends beyond expectations and beyond the rules written by society Designs in it: civilised chaos, Rebel on Mars, heavy on smoke "
  },
  lineup: {
    theme: "lineup",
    label: "02ND COLLECTION",
    t1: "WHAT I",
    t2: "WANT TO SAY",
    subcategoryName: "WHAT I WANT TO SAY",
    planet: "/p3.png",
    planetClass: "planet-lineup",
    des: "The thoughts we don't usually say out loud <br/> A collection of thoughts and everyday truths that often stay unspoken"
  },
};


function findSubIdByName(subcategories, name) {
  const target = (name || "").toUpperCase().trim();
  return subcategories.find((s) => (s.name || "").toUpperCase().trim() === target)?.id || null;
}

function RecommendedPicks({ recommended, className }) {
  if (!recommended?.products?.length) return null;
  return (
    <section className={className} aria-label={recommended.title}>
      <div className={styles["rec-title"]}>{recommended.title}</div>
      <div className={styles["rec-grid"]}>
        {recommended.products.map((p, i) => (
          <Link key={p.id} href={`/product/${p.id}`} className={`${styles["rec-card"]} ${styles[`rec-pos-${i}`]}`}>
            <div className={styles["rec-img"]}>
              {p.image ? (
                <ImgWithFallback src={p.image} alt={p.name} loading="lazy" />
              ) : null}
            </div>
            <div className={styles["rec-name"]}>{p.name}</div>
            <div className={styles["rec-price"]}>
              {formatPriceINR(p.price)}
              {p.comparePrice > p.price && <span className={styles["rec-compare"]}>{formatPriceINR(p.comparePrice)}</span>}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function DashboardHome({ subcategories, initialTheme, recommended }) {
  const [activeTheme, setActiveTheme] = useState(initialTheme);
  const [cartCount, setCartCount] = useState(0);
  const stageRef = useRef(null);

  const theme = THEMES[activeTheme];

  async function switchTheme(themeKey) {
    if (themeKey === activeTheme) return;
    setActiveTheme(themeKey);
    try {
      const subId = findSubIdByName(subcategories, THEMES[themeKey].subcategoryName);
      subId ? await apiGet(`/api/products?subcategoryId=${subId}`) : null;
    } catch {
      // no-op
    }
  }

  return (
    <div className={`dashboard-theme theme-${activeTheme} ${styles.pageWrap}`}>
      <div className={`${styles.corner} ${styles["corner-tl"]}`} />
      <div className={`${styles.corner} ${styles["corner-tr"]}`} />
      <div className={`${styles.corner} ${styles["corner-bl"]}`} />
      <div className={`${styles.corner} ${styles["corner-br"]}`} />

      <DashboardHeader cartCount={cartCount} />

      <div className={styles.main}>
        {/* LEFT PANEL */}
        <div className={styles["left-panel"]}>
          {Object.values(THEMES).map((t) => (
            <div key={t.theme} className={styles["collection-entry"]}>
              <div className={styles["collection-label"]}>{t.label}</div>
              <div className={styles["hero-title"]}>
                {t.t1}
                <span className={styles.accent}>{t.t2}</span>
              </div>
              <div className={styles["hero-tagline"]}>
                {t.des.split("<br/>").map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
              <Link
                href={`/collection?subcategory=${encodeURIComponent(t.subcategoryName)}`}
                className={styles["explore-btn"]}
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          ))}
          <div className={styles["system-status"]}>
            <div className={styles["sys-header"]}>SYSTEM STATUS_</div>
            <div className={styles["sys-body"]}>
              <div className={styles["sys-skull-box"]}>
                <svg viewBox="0 0 50 55" fill="none">
                  <ellipse cx="25" cy="22" rx="17" ry="15" fill="none" stroke="#555" strokeWidth="0.7" />
                  <ellipse cx="18" cy="21" rx="4.5" ry="4.5" fill="none" stroke="#666" strokeWidth="0.8" />
                  <ellipse cx="32" cy="21" rx="4.5" ry="4.5" fill="none" stroke="#666" strokeWidth="0.8" />
                  <rect x="15" y="36" width="20" height="9" rx="1" fill="none" stroke="#555" strokeWidth="0.7" />
                </svg>
              </div>
              <div className={styles["sys-info"]}>
                EMOTIONAL
                <br />
                SYSTEM
                <br />
                <span className={styles.highlight}>ACTIVE</span>
              </div>
            </div>
            <div className={styles["progress-label"]}>
              <span>EMOTIONAL SYSTEM</span>
              <span className={styles.pval}>86%</span>
            </div>
            <div className={styles["progress-bar"]}>
              <div className={styles["progress-fill"]} />
            </div>
            <div className={styles["sys-coords"]}>
              <div>
                28.4180° N
                <br />
                76.9105° E
              </div>
              <div>
                VER. 2.0.5
                <br />
                BUILD 0424
              </div>
            </div>
          </div>
        </div>

        {/* CENTER STAGE */}
        <div className={styles["center-stage"]} ref={stageRef}>
          <OrbitCanvas stageRef={stageRef} />
          <div className={styles["floor-glow"]} />
          <div className={styles["floor-reflect"]} />
          <div className={`${styles["model-wrap"]} ${recommended?.products?.length ? styles.blurred : ""}`}>
            <ImgWithFallback src="/model.png" alt="model" className={styles["model-img"]} />
          </div>

          <div className={styles["mob-hero-label"]}>
            <div className={styles["mob-hero-coll-tag"]}>{theme.label}</div>
            <div className={styles["mob-hero-title-overlay"]}>
              {theme.t1}
              <span className={styles.accent}>{theme.t2}</span>
            </div>
          </div>
          <div className={styles["mob-banner-bar"]}>
            <div className={styles["mob-pieces-info"]}>
              RELEASE: <span>05.24.25</span> &nbsp;&middot;&nbsp; STATUS: <span>FOR THOSE WHO DONT FIT</span>
            </div>
            <Link href="/collection" className={styles["mob-explore-pill"]}>
              SHOP NOW
            </Link>
          </div>

          <RecommendedPicks recommended={recommended} className={styles["rec-desktop"]} />
        </div>

        <RecommendedPicks recommended={recommended} className={styles["rec-mobile"]} />
      </div>

      {/* <div className={styles["float-actions"]}>
        <button type="button" className={styles["float-btn"]}>
          +
        </button>
        <div className={styles["float-barcode"]}>DK-2050</div>
        <button type="button" className={styles["float-skull-btn"]}>
          💀
        </button>
      </div> */}

      {/* FOOTER */}
      <footer className={styles["site-footer"]}>
        <div className={styles["site-footer-brand"]}>DEAD&apos;KIND — DK-2050</div>
        <nav className={styles["site-footer-nav"]}>
          <Link href="/collection" className={styles["site-footer-link"]}>SHOP</Link>
          <Link href="/about" className={styles["site-footer-link"]}>ABOUT</Link>
          <Link href="/contact" className={styles["site-footer-link"]}>CONTACT</Link>
        </nav>
        <div className={styles["site-footer-copy"]}>© DEADKIND 2050 &nbsp; ALL RIGHTS REBELLED.</div>
      </footer>
    </div>
  );
}
