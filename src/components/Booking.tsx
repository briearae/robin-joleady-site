import { bookingContact, bookingNotice, bookingOverview, offerings } from "../data/siteContent.ts";
import { SectionHeading } from "./SectionHeading.tsx";

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function Booking() {
  const email = bookingContact.email?.trim() ?? "";
  const phone = bookingContact.phone?.trim() ?? "";
  const hasContact = email.length > 0 || phone.length > 0;

  return (
    <section id="booking" className="section band-paper" aria-labelledby="booking-title">
      <div className="booking-layout mx-auto w-[min(1120px,calc(100%-2.5rem))]">
        <div className="booking-intro">
          <SectionHeading index="05" id="booking-title" title="Booking" lede={bookingOverview} />
        </div>
        <aside className="contact-slot" aria-label="Booking contact">
          <p className="slot-kicker">Email & phone</p>
          {hasContact ? (
            <div className="contact-lines">
              {email ? (
                <p className="contact-line">
                  <span className="slot-label">Email</span>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              ) : null}
              {phone ? (
                <p className="contact-line">
                  <span className="slot-label">Phone</span>
                  <a href={telHref(phone)}>{phone}</a>
                </p>
              ) : null}
            </div>
          ) : (
            <p className="slot-notice">{bookingNotice}</p>
          )}
        </aside>
        <ul className="offerings">
          {offerings.map((item) => (
            <li key={item.title} className="offering">
              <span className="concho" aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
