import { artist, nav } from "../data/siteContent.ts";
import { SectionLink } from "./SectionLink.tsx";

const year = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="site-footer">
      <div className="mx-auto w-[min(1120px,calc(100%-2.5rem))]">
        <div className="footer-grid">
          <div>
            <p className="footer-name">{artist.name}</p>
            <p className="footer-role">{artist.subtitle}</p>
          </div>
          <nav aria-label="Sections">
            <ul className="footer-nav">
              {nav.map((item) => (
                <li key={item.id}>
                  <SectionLink id={item.id}>{item.label}</SectionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="legal">
          © {year} {artist.name}
        </p>
      </div>
    </footer>
  );
}
