# Welcome to your Dyad app


## Admin

Open `/admin` and sign in with a GitHub fine-grained access key that has "Contents: Read and write" for this repository.

- **Pages**: click any picture or words to change them, including fonts, sizes and colours.
- **Listings**: add, edit, hide and delete listings.
- **Look**: logo, fonts and colours for the whole site.

Publish saves everything as one commit on `main`: `public/content/site.json` and pictures in `public/content/uploads/`.
The code is in `src/cms` and `src/components/admin`. The repository name is set in `src/config/site.ts`.
