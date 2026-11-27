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
