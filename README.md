# Portfolio

React, Vite, Tailwind CSS, Framer Motion and Lucide.

    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

- Text and links: `src/data.js`. The hero, About, Education and Contact text is in `src/App.jsx`.
- Resume: replace `public/Ramakrishna_Shetty.pdf`.
- Contact form: opens the visitor's email app by default. To receive messages directly, copy `.env.example` to `.env`, set `VITE_FORM_ENDPOINT`, and rebuild.

Every push to `main` publishes to https://shettyrk.github.io/ through GitHub Actions.
