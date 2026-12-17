"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { hasApprovedCases, showLanguageSelector, siteConfig } from "@/config/site";
import { getCopy } from "@/content";
import { ContactCta } from "./ContactCta";

const copy = getCopy();

const sectionIds = [
  "home",
  "paint",
  "solutions",
  "robotics",
  "controls",
  "intelligence",
  "engineering-support",
  "industries",
  "capabilities",
  "projects",
  "examples",
  "about",
  "careers",
  "contact",
];

function sectionGroup(id: string) {
  if (["solutions", "robotics", "controls", "intelligence", "engineering-support"].includes(id)) {
    return "solutions";
  }
  if (id === "examples") return "projects";
  return id;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuId = useId();
  const solutionsId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const solutionsRef = useRef<HTMLButtonElement>(null);
  const showProjects = hasApprovedCases();

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(sectionGroup(visible.target.id));
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 1024) {
        setOpen(false);
        setSolutionsOpen(false);
      }
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (solutionsOpen) {
        setSolutionsOpen(false);
        solutionsRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, solutionsOpen]);

  function closeMenu() {
    setOpen(false);
    setSolutionsOpen(false);
  }

  const links = [
    { href: "#paint", id: "paint", label: copy.nav.paint },
    { href: "#industries", id: "industries", label: copy.nav.industries },
    { href: "#capabilities", id: "capabilities", label: copy.nav.capabilities },
    ...(showProjects ? [{ href: "#projects", id: "projects", label: copy.nav.projects }] : []),
    { href: "#about", id: "about", label: copy.nav.about },
    { href: "#careers", id: "careers", label: copy.nav.careers },
    { href: "#contact", id: "contact", label: copy.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          {siteConfig.logo ? (
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
            />
          ) : (
            <span className="brand-name">{siteConfig.shortName}</span>
          )}
        </a>

        <div className="header-actions">
          <ContactCta className="btn btn-primary header-quote-compact" intent="Request a Quote">
            {copy.nav.quote}
          </ContactCta>
          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
          </button>
        </div>

        <nav
          id={menuId}
          className={`site-nav ${open ? "is-open" : ""}`}
          aria-label="Primary"
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (target.closest("a")) closeMenu();
          }}
        >
          <div className="nav-solutions">
            <button
              ref={solutionsRef}
              className={`nav-link nav-disclosure ${active === "solutions" ? "is-active" : ""}`}
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls={solutionsId}
              aria-current={active === "solutions" ? "location" : undefined}
              onClick={() => setSolutionsOpen((value) => !value)}
            >
              {copy.nav.solutions}
              <i className="bi bi-chevron-down" aria-hidden="true" />
            </button>
            <div id={solutionsId} className={`solutions-panel ${solutionsOpen ? "is-open" : ""}`} hidden={!solutionsOpen}>
              <p className="solutions-panel-title">{copy.nav.solutionsMenu}</p>
              {copy.solutions.groups.map((group) => (
                <a key={group.id} href={`#${group.id}`} onClick={closeMenu}>
                  {group.title}
                </a>
              ))}
            </div>
          </div>

          {links.map((link) => (
            <a
              key={link.href}
              className={`nav-link ${active === link.id ? "is-active" : ""}`}
              href={link.href}
              aria-current={active === link.id ? "location" : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          {showLanguageSelector() ? (
            <label className="lang-select">
              <span className="visually-hidden">Language</span>
              <select defaultValue={siteConfig.defaultLocale} aria-label="Language">
                {siteConfig.completeLocales.map((locale) => (
                  <option key={locale} value={locale}>
                    {locale}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <ContactCta className="btn btn-primary header-quote" intent="Request a Quote">
            {copy.nav.quote}
          </ContactCta>
        </nav>
      </div>
    </header>
  );
}
