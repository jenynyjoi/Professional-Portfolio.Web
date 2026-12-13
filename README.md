<<<<<<< HEAD
# The Jenny Edition (ny–)

A scroll-driven portfolio: illustrated landscape, an envelope that opens into a newspaper front page, project stories, résumé and a contact letter.
Built with **HTML, Tailwind CSS (v3) and vanilla JavaScript**. No framework.

## Folder structure

```
ny-journal/
├─ index.html                  the whole page (markup only)
├─ package.json                scripts + dev dependencies
├─ tailwind.config.js          Tailwind settings, theme colors / fonts
├─ src/css/
│  ├─ main.css                 Tailwind entry file (imports the two files below)
│  ├─ site.css                 layout, pages, profile, works, about, interests, contact
│  └─ intro.css                envelope / mailbox / landscape intro + project story pages
├─ assets/
│  ├─ js/
│  │  ├─ date.js               today's date in the masthead
│  │  ├─ page.js               stacked pages, nav, progress bar
│  │  ├─ intro.js, mailbox.js  scroll-driven envelope → newspaper animation
│  │  ├─ contact.js            letter form (Web3Forms) + "coming soon" links
│  │  ├─ stories.js            project card → full story view and gallery
│  │  ├─ colour-reveal.js      black-and-white → colour photo hover/tap
│  │  └─ photo-cursor.js       cursor effect on project detail photos
│  ├─ img/                     photo-1.jpg … photo-14.jpg, favicon.svg
│  └─ resume/Jenny-Joy-Orquiola-CV.pdf
└─ dist/styles.css             built CSS (generated, already included)
```

## Run it

1. Install Node.js 18+ from nodejs.org.
2. In this folder: `npm install`
3. `npm run dev` then open the address it prints (usually http://localhost:3000).
   It rebuilds the CSS whenever you save a file in `src/css`.

No Node? `dist/styles.css` is already built, so you can double-click `index.html` and it works.

Before deploying run `npm run build` to refresh `dist/styles.css`.

## Where to change things

- Text and sections: `index.html`
- Colors, spacing, animations: `src/css/site.css` and `src/css/intro.css`. You can also use Tailwind classes directly in `index.html`; the build picks them up. (Tailwind's reset is turned off in `tailwind.config.js` so the design stays exactly as is.)
- Photos: all images are in `assets/img/` (`photo-1.jpg` is the hero portrait). Replace a file with the same name, or update the `<img>` / story gallery paths in `index.html` and `assets/js/stories.js`.
- Résumé: replace the PDF in `assets/resume/` with the same file name.
- LinkedIn: in the Contact section, set the real URL and delete the `hidden` attribute on that `<li>`.

## Contact form (sends real messages)

1. Go to https://web3forms.com, enter `orquiolajennyjoy@gmail.com` and get your free access key by email.
2. Open `assets/js/contact.js` and replace `PASTE_YOUR_ACCESS_KEY_HERE` with that key.
3. Save, reload, and send yourself a test letter. It arrives in your inbox.

Until a key is added, the button falls back to opening the visitor's email app.

## Deploy (free)

Push to GitHub, then connect the repo to Cloudflare Pages, Netlify or Vercel.
Build command: `npm run build`. Output directory: `.` (the project root).
=======
# Professional-Portfolio.Web
>>>>>>> eb659e6f20b63bb34af2e4cbbfa7160b7f0711ec
