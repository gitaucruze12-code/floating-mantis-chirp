# ADVENTRA

A guide to Watamu, Kenya: stays, land, safaris, food, nightlife and local shops.


## Admin

Open `/admin`. Once the database is connected (Database tab) and published, sign in with the email and password of the owner user you created in Supabase. Publishing also needs a GitHub fine-grained access key with "Contents: Read and write" for this repository, entered once on each device. Until the database is connected, the key is the sign-in.

- **Pages**: click any picture or words to change them, including fonts, sizes and colours.
- **Listings**: add, edit, hide and delete listings.
- **Look**: logo, fonts and colours for the whole site.

Publish saves everything as one commit on `main`: `public/content/site.json` and pictures in `public/content/uploads/`.

## Database

Listings, words and pictures live in `public/content/site.json`. Reviews and requests live in a Supabase database, described in `supabase/schema.sql`. The Database tab in the admin connects it and shows everything stored.
Until it is connected, a review stays on the writer's own device and forms say that nothing was sent.
To see it filled in, choose "Look around with example data" on the admin sign-in page. The example data stays in that browser (`src/services/demo.ts`).
To test with a database on your own computer, run `npm run dev:local` and open http://localhost:8090. It runs `supabase/schema.sql`, saves to `local-data/`, and the admin's Database tab exports it for Supabase.
Every form uses `src/components/site/RequestForm.tsx`; the questions are in `src/data/requestTypes.ts`.

The code is in `src/cms` and `src/components/admin`. The repository name is set in `src/config/site.ts`.
