# ksha23.github.io

Kyle Sha's personal website, live at https://ksha23.github.io.

## Editing

Almost all text lives in `src/data/resume.tsx`: the intro, work entries, education, skills,
projects and publications. Images are in `public/` (`avatar.jpg`, `logos/`, `projects/`).
Logos are pre-fitted to the round slots, so add new ones at the same 192 px square size.
The link-preview image is `src/app/opengraph-image.png`.

## Running locally

```sh
npm install
npm run dev        # http://localhost:3000, reloads on save
npm run build      # static export into out/
```

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the static export and
publishes it to GitHub Pages.

## Credits

Built on the [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) (MIT license,
see `LICENSE`).
