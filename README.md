# Blue Wave Gaming

Next.js (App Router) site in TypeScript.

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
npm run lint
```

## Change the content

Sign in at `admin.bluewavecasino.com`. The website shows a change in about a
minute. Nothing here needs to change.

## Hosting

Every push to `main` is checked by GitHub and packed into an image. On the VPS,
`./update.sh` in Bluewave-Backend starts it. The site has no secrets. Its one
setting, `CONTENT_URL`, is explained in `.env.example`.

## Where things are


- `src/lib/content.ts`: gets the links, games, bonuses, questions and other words from the database
- `src/lib/content.json`: the copy the site uses while it has no database
- `src/lib/cashout.ts`: cashout rules and amounts
- `src/app/page.tsx`: home page
- `src/app/contact`, `games`, `bonuses`, `how-to-play`, `questions`: the other pages
- `src/app/layout.tsx`: header, menus, footer, site title and fonts
- `src/app/site.module.css`: styles shared by the pages
- `src/components/Calculator.tsx`: cashout calculator
- `src/components/Contacts.tsx`: contact cards
- `src/app/globals.css`: brand colors
- `src/components/GameArt.tsx`: drawings on the game cards
- `src/components/HomePlay.tsx`: home page with the wheel and six games
- `src/components/Lobby.tsx`: games page
- `src/components/Wheel.tsx`, `GameCards.tsx`, `MessageBar.tsx`: parts both pages use
- `src/components/BrandLogo.tsx`: Messenger, WhatsApp and Facebook logos
- `src/components/Marquee.tsx`: moving rows
- `src/components/Headline.tsx`: changing headline
- `src/components/NavLinks.tsx`: side menu and phone tabs
- `src/assets/`: logo files and game images
