# AGENTS.md

Instructions for AI coding tools (Claude Code, Codex, Cursor and others) working on this store.

This is a static Astro site with no backend that presents the TshirtsClubShop Etsy shop. Products are Markdown files, the Buy button is a plain link to the product's Etsy listing (`etsyUrl`; a Stripe Payment Link is used only when `etsyUrl` is missing). Do not add a cart, a server route, an API route, a database or a client framework: the theme exists to avoid them.

## Commands

```bash
npm install --registry https://registry.npmjs.org
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run check      # astro check: types and frontmatter
BASE_PATH=/astro-ai-shop npm run build   # same build for a GitHub project page
```

Node 22.23.4 or newer. Run `npm run build` and `npm run check` after every change; both must pass with 0 errors.

## Add a product

1. Create `src/content/products/<slug>.md`. The file name is the URL (`/products/<slug>/`) and the `client_reference_id` Stripe receives, so use lowercase letters, digits and dashes only.
2. Copy the frontmatter from an existing product, for example `src/content/products/bone-folder.md`. Required: `title`, `price` (a number in the main currency unit, `34` not `"$34"`), `currency` (three letters), `image`, `summary` (200 characters max), `category`. The schema is in `src/content.config.ts`; a wrong field fails the build with a clear message.
3. `category` must be an `id` from `store.categories` in `src/data/store.ts`. Add a new category there if needed.
4. Put the image in `public/products/` and write its path without the base path: `image: /products/<slug>.svg`. Square images look best. Add `imageAlt`.
5. Write `specs` and `faq` with specific facts (materials, fit, personalisation).
6. Optional: `badge: New`, `soldOut: true`, `featured: true` (shows on the home page), `order: 10` (lower comes first).
7. Set `etsyUrl` to the Etsy listing URL (`https://www.etsy.com/uk/listing/<id>/<slug>`) and `price` to the starting price shown on Etsy, in `GBP`. Images can be copied from the listing (`https://i.etsystatic.com/...il_794xN...jpg`) into `public/products/<slug>.jpg`. Never invent sizes, colours or delivery times: the page says these are chosen on Etsy.
8. Without `etsyUrl`, leave `paymentLink` and `paymentLinkTest` as `https://buy.stripe.com/REPLACE_ME` and `https://buy.stripe.com/test_REPLACE_ME` until the user gives you real links. The Buy button then shows "Checkout not connected yet" instead of a broken link.

Never invent a Payment Link. Only the user can create one in their Stripe dashboard.

## Set the Stripe links

Ask the user for each product's Payment Link (from Stripe: Payment Links, open the link, copy the URL). Test links start with `https://buy.stripe.com/test_`.

- Paste the test link into `paymentLinkTest` and the live link into `paymentLink`.
- `PUBLIC_STRIPE_MODE=test` (in `.env` and in `.github/workflows/deploy.yml`) uses `paymentLinkTest`; `live` uses `paymentLink`.
- Remind the user that the success redirect, quantity, shipping and stock limit are settings on each link in Stripe, not in this repo. The README section "Set up Stripe" lists them.
- Keep `price` in the Markdown equal to the price on the Stripe link. Stripe charges what the link says.

## Change the store name, copy and colors

- Name, tagline, email, location, navigation, categories, the checkout line and all shipping and returns text: `src/data/store.ts`.
- Colors and fonts: the six tokens at the top of `src/styles/global.css` (`--blotter`, `--ink`, `--cloth`, `--thread`, `--greyboard`, `--endpaper`) and their dark-mode values just below. Keep text contrast at 4.5:1 or more.
- Home page headline and the "Buying here" facts: `src/pages/index.astro`. About, contact, terms and privacy: the matching files in `src/pages/`.

## Rules for changes

- Internal links and image paths go through `url()` from `src/lib/shop.ts`, so the site works under a base path.
- There is no Ask box or AI widget; the shop owner removed it on purpose. Do not add it back.
- Copy is plain English in sentence case. Buttons say what happens ("Buy for $24").
