# Divine Whisper

Divine Whisper is a calm, editorial-style wellness website built for a personal brand centered on reflection, emotional awareness, and inner growth.

The site introduces the brand, outlines its session offerings, shares space for future journal writing, and gives visitors a simple way to get in touch.

## What the site includes

- **Home** — a welcoming introduction, featured sessions, and a clear call to action
- **About** — founder story, vision, mission, and core values
- **Services** — five reflective session offerings with short descriptions
- **Journal** — placeholder article cards for future writing
- **Contact** — inquiry form, social links, and booking note

## Built with

- **Next.js** (App Router)
- **React**
- **TypeScript**
- **Tailwind CSS**
- **next/font** for Google Fonts

## Design notes

The visual direction is soft, spacious, and minimal.

- **Headings:** Cormorant Garamond
- **Body text:** Inter
- **Palette:** lavender, sage, blush, cream, charcoal, and deep plum

## Running the project locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev     # start local development
npm run build   # create a production build
npm run start   # run the production build
npm run lint    # run lint checks
```

## Project structure

```text
app/         Route files and page layouts
components/  Reusable UI pieces
lib/         Shared content and site data
public/      Static assets
```

## Notes

The contact form is currently presentational and ready to be connected to an email service, form backend, or booking flow if needed.
