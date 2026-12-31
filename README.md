# Jayesh Gujar — Java Full Stack Developer

## Start in VS Code

1. Extract the ZIP. Open the extracted folder containing package.json.
2. Use Node.js 24 with npm. Open Terminal → New Terminal.
3. Run the following commands. The first command needs an internet connection.

```sh
npm ci --cache .npm-cache
npm run dev
```

Open http://localhost:3000 or the local address printed in the terminal. Click the introduction or press Enter to begin. The intro includes sound. Use Ctrl+C to stop.

If Windows PowerShell blocks npm.ps1, select Command Prompt in VS Code or use npm.cmd ci --cache .npm-cache and npm.cmd run dev.

## Edit the portfolio

- app/page.tsx contains the introduction, education and training.
- data/projects.json controls project order, descriptions, technologies, facts and links. Leave missing links empty. Keep each id unique.
- public/projects contains original illustrated covers, one folder per project. Replace cover.webp with your own 16:10 screenshot to change a cover.
- components/Hero.tsx and components/SkillsSection.tsx contain the headline and skills.
- components/Navbar.tsx and components/Footer.tsx contain the social links.
- public/Jayesh-Gujar-Resume.pdf is served publicly, including contact information. Review before deploying.
- Set SITE_URL to the final domain before a production build for absolute social sharing URLs.
- The animated layout, illustration, stickers and original fonts come from the supplied template. Review rights before public distribution. Additional handwriting fonts include their licenses in public/fonts.

## Local production check

Run npm run lint, npm run build, then npm start. The portfolio is a standalone Next.js site. External demos and repositories open separately.
