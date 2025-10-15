## MORABU Site (React + TypeScript + Vite)

### Prerequisites
- Node.js 18+ and npm (or pnpm/yarn)

### Local setup
```bash
git clone https://github.com/20116007/MORABU_Site.git
cd MORABU_Site/morabu-site
npm install
npm run dev
```

The app will start on `http://localhost:5173`.

### Build and preview
```bash
npm run build
npm run preview
```

### Commit and push to GitHub
```bash
git add .
git commit -m "feat: initial React+TS site with Taj Mahal hero"
git branch -M main
git remote add origin https://github.com/20116007/MORABU_Site.git
git push -u origin main
```

### Project structure
```
morabu-site/
  index.html
  src/
    main.tsx
    App.tsx
    components/Hero.tsx
    styles.css
    assets/tajmahal.svg
  package.json
  tsconfig.json
```

### Notes
- The background artwork is an AI-stylized SVG of the Taj Mahal located at `src/assets/tajmahal.svg` and used in the hero section.


