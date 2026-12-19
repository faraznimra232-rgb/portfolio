# Nimra Faraz | Portfolio

Personal portfolio built with **React**, **HTML**, **CSS** and **Node.js** (Vite), with a Node.js
contact-form backend.

## Run it on your computer

1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open this folder in a terminal and run:

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173

## Contact form setup (so messages reach your inbox)

Messages from the form are sent to **both** `faraznimra699@gmail.com` and `faraznimra232@gmail.com`.
To let the server send email you need a Gmail "App password":

1. Open your Google account, go to **Security** and turn on **2-Step Verification**.
2. Open https://myaccount.google.com/apppasswords , create an app password named `portfolio`
   and copy the 16-letter code.
3. **On your computer:** copy `.env.example` to `.env.local`, paste the code after `SMTP_PASS=`,
   then restart `npm run dev`.
4. **Online (Netlify or Vercel):** add two environment variables, `SMTP_USER` (the Gmail address that
   sends, for example `faraznimra699@gmail.com`) and `SMTP_PASS` (the 16-letter code), then redeploy.
   On Netlify: **Site configuration, then Environment variables**. On Vercel: **Settings, then Environment Variables**.

Until this is done the form shows "The contact form is not set up yet" and visitors can still use the email button.
To change who receives the messages, edit `DEFAULT_TO` in `api/contact.js` or set `CONTACT_TO` on Vercel.

Never put the app password in `src/` or commit `.env.local` (it is already in `.gitignore`).

## Put it online for free with Netlify

1. Push this folder to a new GitHub repository.
2. On https://app.netlify.com choose **Add new site, then Import an existing project**, connect GitHub
   and pick the repository.
3. Netlify reads `netlify.toml` by itself (build command `npm run build`, publish folder `dist`,
   contact function in `netlify/functions`). Do not change anything and click **Deploy**.
4. Open **Site configuration, then Environment variables**, add `SMTP_USER` and `SMTP_PASS`
   (see the contact form section above), then **Deploys, then Trigger deploy** once more.
5. Optional: **Domain management** lets you rename the free address to something like `nimra-faraz.netlify.app`.

## Put it online with Vercel (alternative)

1. Push this folder to a new GitHub repository.
2. On vercel.com choose **Add New, then Project**, import the repository and click **Deploy**.
   Vercel detects Vite by itself, and the `api/` folder becomes the contact backend.
3. Add the environment variables from the section above and redeploy.

## Where to edit things

| What | File |
| --- | --- |
| All text, projects, links, numbers, skills | `src/data.js` |
| Colors, fonts, layout | `src/styles.css` |
| Page sections | `src/sections/` |
| Contact form backend (Node.js) | `api/contact.js` (Netlify wrapper: `netlify/functions/contact.js`) |
| Your CV (Download CV button) | `public/resume.pdf` |
| Page title and link preview | `index.html` |
