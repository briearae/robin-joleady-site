import { artist, photos } from "../data/siteContent.ts";
import { SectionLink } from "./SectionLink.tsx";

export function Hero() {
  const doorway = photos.find((photo) => photo.id === "doorway");
  const courtyard = photos.find((photo) => photo.id === "courtyard");

  return (
    <section className="hero" id="top" aria-labelledby="artist-name">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="kicker">
            <span className="concho" aria-hidden="true" />
            {artist.kicker}
          </p>
          <h1 id="artist-name" className="hero-title">
            {artist.first} <em>{artist.last}</em>
          </h1>
          <p className="hero-deck">{artist.subtitle}</p>
          <p className="hero-line">{artist.heroLine}</p>
          <div className="hero-actions">
            <SectionLink id="music" className="btn btn-gold">
              Listen Now
            </SectionLink>
            <SectionLink id="booking" className="btn btn-line">
              Booking
            </SectionLink>
          </div>
        </div>
        {doorway ? (
          <figure className="hero-figure">
            <img
              src={doorway.src}
              alt={doorway.caption}
              width={doorway.width}
              height={doorway.height}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        ) : null}
      </div>
      {courtyard ? (
        <figure className="courtyard">
          <img
            src={courtyard.src}
            alt={courtyard.caption}
            width={courtyard.width}
            height={courtyard.height}
            style={{ objectPosition: courtyard.objectPosition }}
            decoding="async"
          />
          <figcaption aria-hidden="true">{courtyard.label}</figcaption>
        </figure>
      ) : null}
    </section>
  );
}
