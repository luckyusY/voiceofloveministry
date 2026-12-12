"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "../ui.module.css";
import { LATEST_UPDATE } from "../data/latestUpdate";

const LINKS: [string, string][] = [
  ["What We Do", "/what-we-do"],
  ["Who We Are", "/about"],
  ["Where We Work", "/where-we-work"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className={styles.topbarWrap}>
        <div className={styles.topbar}>
          <Link href={LATEST_UPDATE.href} className={styles.topbarNews}>
            <span className={styles.newPill}>New</span>
            <span>Photos from our Uganda refugee camp visit &rsaquo;</span>
          </Link>
          <Link href="/donate">Give monthly &rsaquo;</Link>
        </div>
      </div>

      <div className={styles.navInner}>
        <Link href="/" className={styles.brand} aria-label="The Voice of Love — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" className={styles.brandLogo} />
          <span className={styles.brandText}>
            The Voice of Love<em>Ministry</em>
          </span>
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          {LINKS.map(([label, href]) => {
            const active = href.startsWith("/#")
              ? false
              : pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={active ? styles.navActive : ""}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/donate" className={styles.donateBtn}>
            <HeartIcon /> Donate
          </Link>
        </nav>

        <button
          className={styles.burger}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span data-open={open} />
        </button>
      </div>
    </header>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12 20s-7-4.6-7-10.1A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 2.9C19 15.4 12 20 12 20Z" />
    </svg>
  );
}
