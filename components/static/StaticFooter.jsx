import Link from "next/link";
import Barcode from "./Barcode";
import styles from "./StaticFooter.module.css";

const NAV = [
  { label: "SHOP", href: "/collection" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export default function StaticFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles["footer-left"]}>
        <span>DK-2050</span>
        <span style={{ color: "var(--border-mid)" }}>+</span>
        <Barcode className={styles.barcode} />
        <span>UNKNOWN SIGNAL</span>
      </div>
      <div className={styles["footer-center"]}>DEAD INSIDE. ALIVE ANYWAY.</div>
      <div className={styles["footer-right"]}>
        <nav className={styles["footer-nav"]}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={styles["footer-nav-link"]}>
              {n.label}
            </Link>
          ))}
        </nav>
        <span>© DEADKIND 2050</span>
        <span>ALL RIGHTS REBELLED.</span>
      </div>
    </footer>
  );
}
