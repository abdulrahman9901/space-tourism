"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useId, useState } from "react";
import styles from "./Header.module.css";

const navLinks = [
  { href: "/", label: "Home", index: "00" },
  { href: "/destination", label: "Destination", index: "01" },
  { href: "/crew", label: "Crew", index: "02" },
  { href: "/technology", label: "Technology", index: "03" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logoLink} onClick={() => setMenuOpen(false)}>
          <Image
            src="/assets/shared/logo.svg"
            alt="Space tourism"
            width={48}
            height={48}
            className={styles.logoImage}
          />
        </Link>
        <div className={styles.ruleLine} aria-hidden />

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? panelId : undefined}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Image
            src={menuOpen ? "/assets/shared/icon-close.svg" : "/assets/shared/icon-hamburger.svg"}
            alt=""
            width={24}
            height={21}
            className={styles.menuIcon}
          />
        </button>

        <nav className={styles.primaryNav} aria-label="Primary">
          <ul className={styles.navList}>
            {navLinks.map(({ href, label, index }) => (
              <li key={href} className={styles.navItem}>
                <Link href={href} className={styles.navLink}>
                  <span className={styles.navIndex}>{index}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {menuOpen ? (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={styles.mobileOverlay}
        >
          <div className={styles.mobileOverlayInner}>
            <ul className={styles.mobileNavList}>
              {navLinks.map(({ href, label, index }) => (
                <li key={href} className={styles.mobileNavItem}>
                  <Link
                    href={href}
                    className={styles.mobileNavLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className={styles.mobileNavIndex}>{index}</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </header>
  );
}
