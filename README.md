# BP PLACE HOTEL — Patna

Premium responsive hotel website starter for BP PLACE HOTEL.

## Included
- Responsive hotel landing page (HTML/CSS/JS)
- Room information and MakeMyTrip booking links
- Hotel facilities, location, contact and policy sections
- Staff portal setup page at `/admin/`

## Booking
All booking CTAs point to the supplied MakeMyTrip link: https://app.mmyt.co/Xm2V/7932lgdt

## Important content notes
- Room rates are listing snapshots only; MakeMyTrip is the source for live rates and availability.
- Room capacity and facilities should be confirmed by the hotel before publication.
- Current room photos are illustrative stock imagery, not verified BP PLACE HOTEL photographs. Replace them with the hotel's own approved photos before launch.
- Contact number currently shown: 07070994574.

## Admin system — next implementation stage
The staff portal is intentionally not pretending to authenticate users yet. A production admin panel needs a backend such as Supabase (Auth + Postgres + Storage), owner/staff roles, row-level security, and protected media uploads. Configure credentials through deployment environment variables; never commit service-role keys or passwords to this repository.

## Deploy
This is a static site and can be deployed with GitHub Pages, Netlify or Vercel. For GitHub Pages, enable Pages for the `main` branch and root folder in repository Settings → Pages.
