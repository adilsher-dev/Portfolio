# Adil Sher – Portfolio

## Run
Needs Node.js 20+.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Edit
- Text, email, GitHub, LinkedIn, LeetCode, project links, achievements: `data/site.ts`
- Photo: replace `public/profile.jpg` (3:4 portrait)
- Resume: replace `public/resume.pdf` (public to anyone, so remove your phone number if you prefer)

## Contact form
Without setup it opens the visitor's email app. To receive messages directly,
create a form at formspree.io and set `NEXT_PUBLIC_FORMSPREE_ID` (the code after `/f/`)
in `.env.local` or in Vercel's environment variables, then redeploy.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New > Project and import it (Next.js is auto-detected).
3. Add the variable above if used, then Deploy.
