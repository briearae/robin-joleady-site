import { shows, showsAnnouncement } from "../data/siteContent.ts";
import { SectionHeading } from "./SectionHeading.tsx";
import { SectionLink } from "./SectionLink.tsx";

export function Shows() {
  return (
    <section id="shows" className="section shows-band" aria-labelledby="shows-title">
      <div className="mx-auto w-[min(46rem,calc(100%-2.5rem))]">
        <SectionHeading index="04" id="shows-title" title={showsAnnouncement.title} />
        {shows.length === 0 ? (
          <>
            <div className="rules" aria-hidden="true">
              <span />
              <span />
            </div>
            <p className="shows-empty">
              {showsAnnouncement.lead} {showsAnnouncement.prompt}{" "}
              <SectionLink id="booking">{showsAnnouncement.action}</SectionLink>
            </p>
          </>
        ) : (
          <ol className="show-list">
            {shows.map((show) => (
              <li key={`${show.date}|${show.venue}|${show.location}`}>
                <p className="show-date">{show.date}</p>
                <p className="show-venue">{show.venue}</p>
                <p className="show-location">{show.location}</p>
                {show.details ? <p className="show-details">{show.details}</p> : null}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
