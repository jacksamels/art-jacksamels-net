# art.jacksamels.net

Static site. No build step.

- `settings.js`  edit name, hero image, collection years/text, per-piece names + sizes (`works`), About text
- `collections.js`  collections and image order (website order)
- `img/<collection>/NN.jpg` overview images (1800px), `NN-t.jpg` index thumbnails
- `fonts/`  Ivory (serif). Small footer text uses Helvetica Neue from the system.

## Publish
Cloudflare dashboard > Workers & Pages > Create > Pages > Upload assets,
drag this folder in, then add the custom domain art.jacksamels.net.
