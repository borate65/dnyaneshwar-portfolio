# Dnyaneshwar Borate — React + SCSS Portfolio

A responsive, single-page developer portfolio inspired by the navy-blue and cyan design.

## Run locally

1. Install Node.js (18 or newer).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Folder structure

Every page section keeps its JSX and SCSS together:

- `src/sections/Home/Home.jsx` + `Home.scss`
- `src/sections/About/About.jsx` + `About.scss`
- `src/sections/Skills/Skills.jsx` + `Skills.scss`
- `src/sections/Projects/Projects.jsx` + `Projects.scss`
- `src/sections/Experience/Experience.jsx` + `Experience.scss`
- `src/sections/Blog/Blog.jsx` + `Blog.scss`
- `src/sections/Contact/Contact.jsx` + `Contact.scss`

Shared header and footer components follow the same pattern.

## Personalize before publishing

- Replace the portrait placeholder images in `Home.jsx` and `About.jsx` with your own photo.
- Update email and phone details in `Contact.jsx`.
- Replace the social profile URLs in `Header.jsx`, `Home.jsx` and `Contact.jsx`.
- Add your actual resume as `public/resume.pdf`.
- Review company dates, project descriptions, skills and experience details.
- Replace the sample project/blog preview images with screenshots of your own work.

## Notes

The contact form opens the visitor's default email app using a `mailto:` link. For server-side form delivery, connect a form service or your own API.
