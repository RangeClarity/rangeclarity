"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import FoxSeal from "@/app/_components/FoxSeal";
import styles from "../theGate.module.css";
import { LINKS, LOGIN_LABEL, NAV_ITEMS, PRIMARY_CTA_LABEL, RESOURCE_LINKS } from "../data";
import { IconChevron, IconClose, IconMenu } from "./icons";

export default function SiteHeader() {
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const resourcesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!resourcesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResourcesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [resourcesOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link className={styles.brand} href="/" aria-label="RangeClarity home">
          <FoxSeal className={styles.brandSeal} size={26} />
          <span className={styles.brandWord}>RangeClarity</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} className={styles.navLink} href={item.href}>
              {item.label}
            </a>
          ))}
          <div className={styles.resources} ref={resourcesRef}>
            <button
              type="button"
              className={`${styles.resourcesBtn} ${resourcesOpen ? styles.resourcesOpen : ""}`}
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
              onClick={() => setResourcesOpen((v) => !v)}
            >
              Resources <IconChevron size={12} />
            </button>
            {resourcesOpen ? (
              <div className={styles.resourcesMenu} role="menu" aria-label="Resources">
                {RESOURCE_LINKS.map((r) => (
                  <Link
                    key={r.href}
                    role="menuitem"
                    className={styles.resourcesItem}
                    href={r.href}
                    onClick={() => setResourcesOpen(false)}
                  >
                    {r.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </nav>

        <div className={styles.headerActions}>
          <Link
            className={`${styles.btn} ${styles.btnGhost} ${styles.btnSm} ${styles.headerGhost}`}
            href={LINKS.memberAccess}
          >
            {LOGIN_LABEL}
          </Link>
          <Link className={`${styles.btn} ${styles.btnPrimary} ${styles.btnSm}`} href={LINKS.primaryCta}>
            {PRIMARY_CTA_LABEL}
          </Link>
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <IconClose size={16} /> : <IconMenu size={16} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              className={styles.mobileNavLink}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          {RESOURCE_LINKS.map((r) => (
            <Link key={r.href} className={styles.mobileNavSub} href={r.href} onClick={() => setMenuOpen(false)}>
              {r.label}
            </Link>
          ))}
          <Link className={styles.mobileNavSub} href={LINKS.memberAccess} onClick={() => setMenuOpen(false)}>
            {LOGIN_LABEL}
          </Link>
          <Link
            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnMd} ${styles.mobileNavCta}`}
            href={LINKS.primaryCta}
            onClick={() => setMenuOpen(false)}
          >
            {PRIMARY_CTA_LABEL}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
