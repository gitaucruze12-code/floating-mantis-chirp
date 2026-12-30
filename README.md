# ADVENTRA

A guide to Watamu, Kenya: stays, land, safaris, food, nightlife and local shops.


## Admin

Open `/admin` and sign in with a GitHub fine-grained access key that has "Contents: Read and write" for this repository.

- **Pages**: click any picture or words to change them, including fonts, sizes and colours.
- **Listings**: add, edit, hide and delete listings.
- **Look**: logo, fonts and colours for the whole site.

Publish saves everything as one commit on `main`: `public/content/site.json` and pictures in `public/content/uploads/`.

## Database

Listings, words and pictures live in `public/content/site.json`. Reviews and enquiries live in a Supabase database, described in `supabase/schema.sql`. The Database tab in the admin connects it and shows everything stored.
Until it is connected, a review stays on the writer's own device.

The code is in `src/cms` and `src/components/admin`. The repository name is set in `src/config/site.ts`.
