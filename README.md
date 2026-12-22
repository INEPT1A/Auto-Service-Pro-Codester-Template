# Auto Service Pro — Commercial Website Template

Premium dark-performance automotive service center template. Built with HTML, CSS, vanilla JavaScript, Three.js and an Express + SQLite starter backend.

## Included
- Responsive landing page with industrial graphite / brushed-steel / red visual system.
- Procedural interactive 3D inline-four engine and rotatable original stylized coupe (Three.js).
- English, Russian and Kazakh interface dictionaries; language preference persists in the browser.
- Service catalog and editable prices loaded from SQLite.
- Appointment request form with date and time selection.
- Indicative repair estimate calculator.
- Client registration/login, booking history and review submission.
- Admin dashboard: booking status updates, service price edits and review moderation.
- Team, gallery, FAQ, contact placeholders and client area.
- SEO metadata, semantic landmarks, keyboard focus states and reduced-motion support.

## Requirements
- Node.js 18 or newer
- npm
- Internet connection for Google Fonts, remote demo photography and the Three.js CDN (self-host these assets for fully offline deployment).

## Run locally
1. Extract the archive.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and set a unique `SESSION_SECRET`, admin email and password.
5. Run `npm start`.
6. Open `http://localhost:3000`.

Default demo administrator (change before deployment):
- Email: `admin@example.com`
- Password: `ChangeMe123!`

The SQLite database is created automatically at `server/autoservice.sqlite`. Back it up regularly. Do not expose the default administrator credentials on a public deployment.

## Customize
- Business name: `.env` → `BUSINESS_NAME`; replace visible `[FILL IN ...]` contact placeholders in `public/index.html`.
- Colors, typography and layout: CSS variables at the top of `public/styles.css`.
- Interface translations: `translations` object in `public/app.js`. Add a locale object with the same keys, then add its option to `#language` in `index.html`.
- Services and starting prices: edit them in the admin dashboard or update the seed list in `server/index.js`.
- Team profiles, gallery images, sample reviews and FAQ: edit the matching sections in `public/index.html`; review demo records are seeded in `server/index.js`.
- 3D scene: procedural geometry is in `createScene()` in `public/app.js`. Replace it with a model you own or are licensed to distribute. The included vehicle is an original stylized primitive model, not a real car brand/model.
- Images: current demo images are remote Unsplash image URLs. For a resale package, verify the license/terms for each final image, download properly licensed assets, and host them locally in `public/images/`.

## Important production checklist
This archive is a customizable starter template, not a turnkey certified workshop management system.
- Use HTTPS in production and set `NODE_ENV=production`.
- Set a strong random `SESSION_SECRET`; use a production session store instead of Express MemoryStore.
- Add rate limiting, CSRF protection, email verification, password reset, audit logging and stronger input validation before public launch.
- Configure database backups and privacy/data-retention policy.
- Connect a real email/SMS provider for booking confirmations and notifications.
- Implement actual availability rules, collision prevention and workshop opening hours.
- Link client bookings to authenticated accounts if the customer books before signing in; current guest requests are stored but not automatically linked.
- Add payment processing only if required and configure it securely on the server.
- Replace all sample content, contact placeholders, demo testimonials and prices with authorized real information.
- Review applicable privacy, consumer protection and accessibility requirements for your target market.

## Codester packaging notes
- Replace remote sample imagery with assets you have rights to redistribute.
- Include screenshots, a live demo and a concise changelog when publishing.
- State the Node.js requirement and backend setup clearly in the item description.
- Never include a live production database, secrets or real customer information in the sale archive.

## License
This starter source is provided for customization and evaluation. Before commercial redistribution, review the licenses/terms of all dependencies and third-party assets. Dependency licenses are available from their respective package repositories.
