"use client";

import { useState } from "react";

type Lang = "lt" | "en";

export function PublicHeader({
  lang = "lt",
  onToggle,
}: {
  lang?: Lang;
  onToggle?: () => void;
}) {
  const lt = lang === "lt";
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["/veiklos", lt ? "Veiklos" : "Activities"],
    ["/projektai", lt ? "Projektai" : "Projects"],
    ["/straipsniai", lt ? "Straipsniai" : "Articles"],
    ["/apie-mus", lt ? "Apie mus" : "About us"],
    ["/kontaktai", lt ? "Kontaktai" : "Contact"],
  ];

  return (
    <header className="content-nav public-header">
      <a className="brand" href="/">
        <span className="brand-mark">MT</span>
        <span className="brand-name">MAŽIEJI TALENTAI</span>
      </a>
      <nav className={`public-nav-links${menuOpen ? " is-open" : ""}`} aria-label={lt ? "Pagrindinis meniu" : "Main menu"}>
        {links.map(([href, label]) => (
          <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
      {onToggle ? (
        <button className="public-language" onClick={onToggle} aria-label={lt ? "Keisti kalbą" : "Change language"}>
          {lang.toUpperCase()} ⇄
        </button>
      ) : null}
      <button
        className={`public-menu-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? (lt ? "Uždaryti meniu" : "Close menu") : (lt ? "Atidaryti meniu" : "Open menu")}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
    </header>
  );
}

export function PublicFooter({ lang = "lt" }: { lang?: Lang }) {
  const lt = lang === "lt";
  return (
    <footer className="public-footer">
      <a className="footer-logo" href="/">
        <b>MT</b><span>MAŽIEJI<br />TALENTAI</span>
      </a>
      <div>
        <small>{lt ? "SUSISIEKIME" : "CONTACT"}</small>
        <a href="mailto:talentaimazieji@gmail.com">talentaimazieji@gmail.com</a>
        <span>+370 670 41158</span>
        <span>Baltijos g. 11-70, Kaunas</span>
      </div>
      <div>
        <small>{lt ? "NUORODOS" : "LINKS"}</small>
        <a href="/veiklos">{lt ? "Veiklos" : "Activities"}</a>
        <a href="/projektai">{lt ? "Projektai" : "Projects"}</a>
        <a href="/straipsniai">{lt ? "Straipsniai" : "Articles"}</a>
        <a href="/privatumas">{lt ? "Privatumas" : "Privacy"}</a>
      </div>
      <small>© 2026 MAŽIEJI TALENTAI · OID E10392379</small>
    </footer>
  );
}
