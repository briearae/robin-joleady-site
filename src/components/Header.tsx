import { useEffect, useState } from "react";
import { nav } from "../data/siteContent.ts";
import { SectionLink } from "./SectionLink.tsx";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = nav
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.05, 0.2, 0.45, 0.7] },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const navEl = document.getElementById("mobile-nav");
    navEl?.querySelector("a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="mx-auto flex h-[4.25rem] w-[min(1200px,calc(100%-2rem))] items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-[1.3rem] leading-none tracking-tight text-cream no-underline"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            close();
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          }}
        >
          Robin JoLeady
        </a>
        <nav className="hidden lg:block" aria-label="Sections">
          <ul className="m-0 flex list-none items-center gap-6 p-0">
            {nav.map((item) => (
              <li key={item.id}>
                <SectionLink
                  id={item.id}
                  className="nav-link"
                  aria-current={active === item.id ? "true" : undefined}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="menu-toggle lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="mobile-nav" className={open ? "mobile-nav is-open" : "mobile-nav"} hidden={!open}>
        <nav aria-label="Sections">
          <ul className="m-0 list-none p-0">
            {nav.map((item) => (
              <li key={item.id}>
                <SectionLink
                  id={item.id}
                  className="mobile-link"
                  onNavigate={close}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
