# Professional Portfolio Template

A clean, responsive portfolio template built with **React** and **Vite**. Designed for developers and freelancers to showcase their work. Easy to customize and ready to sell or deploy.

## Features

- **Single config file** – All content lives in `src/data/portfolio.js`
- **Responsive** – Works on mobile, tablet, and desktop
- **Light & dark mode** – Add `class="dark"` to `<html>` in `index.html` for dark theme
- **Scroll animations** – Sections reveal on scroll
- **Sections** – Hero, About, Experience, Projects, Education, Skills, Contact

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Customization (for buyers / your clients)

**1. Edit content**  
Open `src/data/portfolio.js` and update:

- **personal** – Name, title, tagline, profile image path, resume URL, LinkedIn, GitHub
- **about** – Heading and body text
- **experience** – Array of jobs (company, role, location, period, website, points)
- **education** – Array of degrees (degree, school, location, year, link)
- **skills** – Array of skill strings
- **projects** – Array of projects (title, description, image URL, tags, link, github)
- **contact** – Heading, subtext, email, phone, location, LinkedIn
- **footer** – Copyright text (use `{year}` for current year), optional credits
- **nav** – Navigation links (href, label)

**2. Profile photo**  
Place your image at `public/assets/avatar.jpg` and set `personal.image` to `/assets/avatar.jpg`. If the image is missing, a placeholder is shown.

**3. Dark mode**  
In `index.html`, add `class="dark"` to the `<html>` tag to enable the dark theme.

**4. Page title & meta**  
Update `<title>` and `<meta name="description">` in `index.html`.

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4

## License

Use for personal or commercial projects. If reselling, update this README and the footer credit as needed.
