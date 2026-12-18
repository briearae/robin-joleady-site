# Robin JoLeady

Site for Rocky Mountain country singer-songwriter Robin JoLeady.

## Update the site

Edit `src/data/siteContent.ts`.

- **Shows:** add confirmed dates to `shows`. An empty list shows the announcement, not placeholder venues.
- **Booking:** set `bookingContact.email` and `bookingContact.phone` when those details are confirmed. Until then, the booking section shows a notice instead of contact details.
- **Music and photos:** file paths point at `public/music/` and `public/photos/`.

Do not add show dates, press quotes, award years or categories, social links, or contact details that have not been confirmed.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
