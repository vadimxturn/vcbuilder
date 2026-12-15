# VC Builders website (React)

Redesign of vcbuilderinc.com, a Sacramento windows, siding and remodeling contractor (CA Lic. #972224).

- `src/App.jsx`: all page sections and content (React)
- `src/index.template.html`: HTML head and CSS (design tokens at `:root`)
- `build.mjs`: bundles React into one self-contained `dist/index.html`

## Run it

    npm install
    npm run build      # outputs dist/index.html
    npm run dev        # build + local preview

Vercel builds automatically on every push to `main` (see `vercel.json`).

## Before launch

- Form: search `TODO` in `src/App.jsx` and add the GoHighLevel webhook.
- Images load from vcbuilderinc.com/wp-content/uploads (`IMG` constant). Move them into `public/` if the WordPress site is retired.
- Add real Google reviews when available. None are invented on the page.
