# Eduardo Pisoni · Portfolio

Personal portfolio built with **Astro**, **React** islands, **TypeScript**, **Tailwind CSS** and **Motion**, deployed on **Vercel**. The contact form sends real emails through **Resend** from a serverless endpoint.

## Development

```sh
npm install
cp .env.example .env   # fill in RESEND_API_KEY and CONTACT_TO_EMAIL
npm run dev            # http://localhost:4321
```

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production (`.vercel/output`) |
| `npx astro check` | Type-check the project |

## Structure

```
src/
  components/      Sections (Hero, About, Skills, Projects, Contact) + ContactForm (React island)
  data/profile.ts  Content: contacts, stats, skills, journey, projects
  i18n/ui.ts       UI strings for en and pt-br
  pages/           / (en), /pt-br/ and /api/contact (serverless)
public/cv/         Downloadable CV
```

## Environment variables

| Name | Description |
| :-- | :-- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives form messages |
| `CONTACT_FROM_EMAIL` | Sender (defaults to `onboarding@resend.dev`) |
| `PUBLIC_UMAMI_WEBSITE_ID` | Umami Cloud website ID for click analytics (has a default; set empty to disable) |

## Analytics

Page views and Core Web Vitals come from Vercel Web Analytics and Speed Insights. Button clicks are tracked with [Umami](https://umami.is) through `data-umami-event` attributes (the contact form calls `umami.track` after the request finishes). The script only loads when `PUBLIC_UMAMI_WEBSITE_ID` is not empty, and only counts on `eduardopisoni.dev`.

| Event | Where |
| :-- | :-- |
| `cv-download` | Download button on the CV page |
| `cv-open` | "CV" button in the hero |
| `hero-contact` | "Contact" button in the hero |
| `contact-email`, `contact-linkedin`, `contact-github` | Contact links (`place`: contact, cv, footer) |
| `contact-form-sent`, `contact-form-error` | Contact form result |
| `project-live`, `project-code` | Project links (`project`: name) |
| `read-30s`, `read-90s` | Time with the tab visible on any page |
| `scroll-50`, `scroll-90` | Real scroll depth on any page |

To tell recruiters from bots (email link scanners, ATS crawlers, data-center IPs), `src/lib/umami.ts` sends the browser context (`bot`, `botReasons`, `tz`, `lang`, `langs`, `screen`, `viewport`, `touch`, `webdriver`, `headless`) as Umami session data, and adds `bot`, `botReasons`, `tz`, `lang` and `screen` to every click event.

`bot` is `true` when any of these signals is present (listed in `botReasons`): `viewport>screen` (impossible in a real browser; typical of headless Chrome with its default 800x600 screen), `tz-utc`, `webdriver` or `headless`. Filter by `bot = false` in Umami to see only likely humans.
