import Link from "next/link";
import styles from "./ShopFooter.module.css";

const NAV = [
  { label: "SHOP", href: "/collection" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export default function ShopFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles["footer-coords"]}>DEAD&apos;KIND — DK-2050</div>
      <nav className={styles["footer-nav"]}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={styles["footer-nav-link"]}>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className={styles["footer-right"]}>
        <div className={styles["footer-tagline"]}>DEAD INSIDE. ALIVE ANYWAY.</div>
      </div>
    </footer>
  );
}
