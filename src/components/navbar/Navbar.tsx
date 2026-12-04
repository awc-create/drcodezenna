"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Navbar.module.scss";
import { NAV_LINKS } from "@/config/menu.config";

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the phone menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isLinkActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  // Newspaper-style dateline, e.g. "Thursday, 3 December 2026".
  const getFormattedDate = () =>
    new Date().toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const tagline = "Crafted in language, carried by purpose";

  return (
    <nav className={styles.navbar}>
      <div className={styles.topBorders}>
        <div className={styles.thickLine} />
        <div className={styles.thinLine} />
      </div>

      <div className={styles.titleRow}>
        {/* Desktop/Tablet: date | logo | page label */}
        {/* Mobile: logo on its own row, then date left / page right */}
        <span className={styles.date} suppressHydrationWarning>
          {getFormattedDate()}
        </span>

        <Link href="/" className={styles.siteTitle} aria-label="Dr. Code, go to homepage">
          <Image
            src="/assets/drcode-logo-sm.png"
            alt="Dr. Code"
            width={240}
            height={95}
            priority
          />
        </Link>

        <span className={styles.homeLabel}>{tagline}</span>

        {!isAdmin && (
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={styles.menuIcon} data-open={menuOpen ? "1" : "0"} aria-hidden />
            <span className={styles.menuText}>Menu</span>
          </button>
        )}

        {/* Mobile-only dateline under the logo */}
        <div className={styles.metaRow}>
          <span className={styles.date} suppressHydrationWarning>
            {getFormattedDate()}
          </span>
        </div>
      </div>

      <div className={styles.navBorder} />

      {!isAdmin && (
        <div
          id="site-menu"
          className={styles.navLinks}
          data-open={menuOpen ? "1" : "0"}
        >
        {NAV_LINKS.map((link) => {
          if ("external" in link && link.external) {
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cvLink}
              >
                {link.label}
              </a>
            );
          }

          const href = `/${link.slug}`;
          return (
            <Link
              key={link.slug}
              href={href}
              className={(link.slug === "" ? pathname === "/" : isLinkActive(href)) ? styles.active : ""}
              aria-current={(link.slug === "" ? pathname === "/" : isLinkActive(href)) ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
        </div>
      )}

      <div className={styles.bottomLine} />
    </nav>
  );
}
