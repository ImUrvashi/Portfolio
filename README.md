# Urvashi Bansal: portfolio website

Built with Next.js (React + TypeScript).
Dark and light themes, and it works on phones, tablets and desktops.

## Run it on your computer

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000
```

Changes you save show up in the browser straight away.

## Where to change things

| What | File |
|---|---|
| Email, LinkedIn, CV link, site address | `lib/site.ts` |
| All text: skills, education, jobs, projects, lab entries, collection, poem | `lib/content.ts` |
| Colours (dark and light), spacing, layout | `app/globals.css` |
| Fraud detection story page | `components/FraudStory.tsx` |
| Your CV | put it at `public/cv.pdf` |
| Project videos and posters | `public/media/` |
| Paintings for the jigsaw | put photos in `public/art/`, then in `lib/content.ts` set `art: '/art/your-photo.jpg'` |

Anything in **[square brackets]** is a placeholder still to fill in.

### Placeholders still to fill

- `lib/site.ts`: email, LinkedIn URL, site address (`url`)
- `public/cv.pdf`: your CV (the cv.pdf and Resume buttons point here)
- Certificate links for Rank 18 and Flipkart GRiD, and the GRiD year (`WINS` in `lib/content.ts`)
- School years (`EDUCATION`)
- Honeywell role: what you built and a result (`JOBS`)
- TA role: what you run (`JOBS`)
- Fraud story: time taken, GitHub link, "why I picked it", the "what broke" chapter, what you'd do differently and build next (`components/FraudStory.tsx`)
- Full stories for the other 5 projects (they show a "coming soon" page for now)
- Lab notebook: the question and body text for each entry, and entry 8
- Life beyond: real paintings, sketches and a poem; titles and years
- Hero hover cards: real photos instead of the dashed placeholders

## Put it online with Vercel (free)

1. Push this repo to GitHub.
2. Go to https://vercel.com, sign in with GitHub, and click **Add New → Project**.
3. Pick the `portfolio` repo. Vercel spots Next.js on its own.
4. Click **Deploy**. In about a minute you get a link like `urvashi-portfolio.vercel.app`.
5. Put that link in `SITE.url` in `lib/site.ts` (it's used for link previews), then commit and push.

From then on, every push to GitHub updates the live site by itself, and every pull request gets its own preview link.

**Custom domain (optional):** in Vercel open the project → **Settings → Domains**, add your domain, and follow the DNS steps it shows.

## Check before you push

```bash
npm run lint
npm run build
```

If both finish without errors, Vercel will build it fine too.
