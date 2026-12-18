import { artist, highlights, photos } from "../data/siteContent.ts";
import { SectionHeading } from "./SectionHeading.tsx";

export function Bio() {
  const awards = photos.find((photo) => photo.id === "awards");

  return (
    <section id="bio" className="section band-paper" aria-labelledby="bio-title">
      <div className="mx-auto grid w-[min(1120px,calc(100%-2.5rem))] items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {awards ? (
          <figure className="bio-photo">
            <img
              src={awards.src}
              alt={awards.caption}
              width={awards.width}
              height={awards.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption aria-hidden="true">{awards.label}</figcaption>
          </figure>
        ) : null}
        <div>
          <SectionHeading
            index="01"
            id="bio-title"
            title="Bio & Awards"
            lede="From the Rockies to the grandstands."
          />
          <p className="bio-copy">{artist.bio}</p>
          <ul className="highlights">
            {highlights.map((item) => (
              <li key={item}>
                <span className="concho" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
