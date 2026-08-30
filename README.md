# Image Gallery

React + Vite image gallery with plain CSS (no Tailwind required).

## File structure

```
image-gallery-v2/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                  # entry point
│   ├── App.jsx / App.css         # top-level wrapper
│   ├── imageData.js               # array of {id, url, title, description}
│   └── components/
│       ├── Gallery.jsx / .css     # parent: maps imageData -> ImageCard
│       └── ImageCard.jsx / .css   # reusable child: renders one card
└── README.md
```

## How the requirements map to the code

- **Reusable ImageCard component** → `src/components/ImageCard.jsx`, takes `url`,
  `title`, `description` as props and renders one card.
- **Array of image objects** → `src/imageData.js`.
- **`.map()` rendering** → `src/components/Gallery.jsx` maps `imageData` to
  `<ImageCard />` elements.
- **Props from parent to child** → `Gallery` passes each object's fields to
  `ImageCard` via props.
- **Separation of components** → data, parent, and child each live in their
  own file.
- **Grid layout + responsiveness** → `Gallery.css` uses CSS Grid with media
  queries (1 column on mobile, 2 on tablet, 3 on desktop).
- **React Fragments** → used in `Gallery.jsx` (header + main, no wrapper div)
  and `ImageCard.jsx` (groups title + description).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

## Push to your own GitHub repo

```bash
git init
git add .
git commit -m "Initial commit: image gallery"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```
