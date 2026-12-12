# Uday Karthik Goshika — AI/ML Engineer Portfolio

A responsive personal portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Updating Personal Assets & Links

All portfolio content, links, and placeholder paths are centralized in `src/data/portfolio.js`:

- **Profile Photograph**: Place your image in `src/assets/profile/`, import it at the top of `src/data/portfolio.js`, and set `personalInfo.profilePhoto.src`.
- **Project Screenshots**: Place screenshots in `src/assets/projects/` and assign them to each project's `screenshot.src`.
- **Project GitHub / Live Links**: Set `repoUrl` and `liveUrl` on any project entry in `projectsData`.
- **Cyber Smart AI Certificate**: Place the certificate image in `src/assets/certificates/` and assign it to `journeyData[0].certificate.src` and `certificationsData[0].imageSrc`.
- **Resume**: Place your finalized PDF at `public/resume.pdf` and update `personalInfo.resume` (`available: true`, `url: '/resume.pdf'`).

## Deployment

This project builds a static bundle into `dist/` and can be deployed directly to:
- **Vercel**: Import the repository, keep framework preset as `Vite`, build command `npm run build`, output directory `dist`.
- **Netlify**: Build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: Configure `base` in `vite.config.js` if deploying under a subpath, then publish `dist/`.
