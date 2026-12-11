# AGENTS.md: ceramic tile website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a tile maker or ceramics studio that sells custom glazed tiles to homes, cafes and trade. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Hooks the interactive parts depend on:
  - `components/sections/Nav.tsx`: `.nav__menu`, `.nav__close`, `.nav__overlay`, the `is-hidden` class that hides the bar on scroll down
  - `components/ui/Rotor.tsx`: `.rotor` and the `is-paused` class
  - `components/ui/MakerTool.tsx`: `.mk-preview` (variables `--a`, `--b`, `--core` and `data-inlay`), `data-out`, `.m-swatch`, `data-core`, `data-price`, `data-extra`
  - `components/ui/ContactForm.tsx`: `.ct-form`, `.ct-status`
  - scene scripts in `lib/motion/scenes.js`: `.op-field` `.op-plate` `.c` `.rotor` (opening), `.pt-list` `.is-on` (patterns), `.mg-track` `.mg-window` `.mg-stage` (making), `.tr-sq` (trade)
- `style={{ '--len': '5' }}` on the display lines and the footer wordmark = characters in that line, spaces included: `Inset` is 5.
- The tile is drawn in CSS from three nested squares, and its colours come from the variables `--a` (frame) and `--b` (core) set inline on each tile and swatch. Recolour the palette in `styles/tokens.css` (`--color-3` to `--color-14` are the glazes) and rename the glazes together in the glaze wall, the pairing notes, the designer's swatch lists (`GLAZES` in `components/ui/MakerTool.tsx`), the designer's default summary, the project captions and the patterns and making texts that name them.
- Counts the layout and scripts depend on: thirteen glaze tiles on a 7 column wall; a floor of exactly 36 tiles in 6 columns for the patterns section (the checker start comes from nth-child rules, and each tile's flips through the four layouts are timed by its position in the motion CSS); a 5 by 5 preview floor in the designer; eight tiles on the 3 column puzzle board; three size cards; six projects and eight chips placed by `--c`, `--r`, `--s` (desktop) and `--mc`, `--mr`, `--ms` (phone) on each item. The making track measures its own width, so steps can be added.
- The designer reads its options from the `INLAYS` and `SIZES` arrays in `components/ui/MakerTool.tsx`: `core` is the core size in percent, `extra` the extra price in euros, `price` the price per square metre by size. Keep the same shape when changing prices or options.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, the headline plate, tile rings, text on the navy panels, form fields), `--color-2` #0a1a35 (body text, buttons, rules, navy panels, the Night glaze), `--color-3` #b8144a (Raspberry glaze, focus outline, list bullets, the top contact band), `--color-4` #74152a (Claret), `--color-5` #c22a26 (Signal), `--color-6` #ef6420 (Tangerine), `--color-7` #ebb52a (Marigold, the designer's default core, the thank-you line, the right contact band), `--color-8` #a6772b (Ochre), `--color-9` #17853a (Fern, the designer's default frame, the left contact band), `--color-10` #0b4a66 (Harbour and the secondary text), `--color-11` #0a4597 (Cobalt, the bottom contact band), `--color-12` #0b9ad6 (Lido), `--color-13` #a5c5c9 (Mist, and the backgrounds behind photos while they load), `--color-14` #7a96b4 (Slate). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Sample box button in `Nav`: now `#samples`; owner's target: the sample order page or shop.
- Design your tile and Order samples buttons in `Opening`: now `#maker` and `#samples`; owner's target: keep, or point to a configurator and sample shop.
- Put it in a sample box button under the designer (`MakerTool`), and Build your box in `Samples`: now `#samples` and `#maker`; owner's target: a checkout or an order form that receives the chosen frame, core, inlay and size (the designer form posts nothing).
- Order the studio mix link (`Samples`) and Ask for a trade account button (`Trade`): now `#contact`; owner's target: an order page or trade account form.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `email`, `project`, `area`, `message`) sends nothing: a valid submit shows the thank-you line and clears the form. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms or similar) in `submit()` before that, or delete the form.
- The designer (`components/ui/MakerTool.tsx`, fields `frame`, `core`, `inlay`, `size`) has no submit button and sends nothing: it updates the preview, the summary and the price on every change and blocks a submit. To take orders, pass the chosen values to a shop or an order form (for example as a query string on the Put it in a sample box link), or keep it as a preview only.
- Instagram and Pinterest links in `Footer`: now the networks' home pages; owner's target: the profile addresses. Newsletter link: now a `mailto:` placeholder; owner's target: the newsletter sign-up page.
- The name Inset (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (10, Unsplash: opening 1, making 2, projects 6, samples 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Studio: "Inset Tile Studio S.L.", Valencia, "pressed and fired in Valencia since 2014" (footer, metadata, opening).
- Glazes: thirteen named glazes with pairing notes and the "169 pairs" claim, the bare-clay fourteenth colour (glazes, maker).
- Prices: €84, €96 and €108 per square metre by size, inlay extras of €0, €6 and €10, default €102 (maker, trade); sample box €15 refunded on five square metres or more; delivery free in Spain and €9 to the rest of Europe (samples).
- Trade terms: 15% off list prices, a named person, glaze matching for orders over 40 m², drawings for every size (trade, faq).
- Size specs: thickness 8, 9 and 10 mm, pieces per m² 100, 44 and 25, weight 17, 19 and 21 kg, lead times 3, 4 and 5 weeks (trade).
- Making facts: 1,200 °C, twelve hours up and a day to cool, ten days drying, white stoneware clay (opening, making).
- Projects: six venues with cities, the glazes and, for five of them, the tile size (Bar Quart, Casa Alta, Sucre, Fonda Lumière, Casa Rosa, Lido Sud); the photos are stock images (projects).
- Delivery and lead promises: three days for samples, two days in Spain, four to six days across Europe by pallet, three to five weeks per order (samples, faq).
- Technical claims in the FAQ: frost and sun resistance, the R11 non-slip finish, 10% and 15% spare allowance, three test firings and two extra weeks for custom colours, cleaning advice (faq).
- Services: laying plans with every order and recommended tilers in Valencia, Barcelona and Madrid (faq).
- Showroom: address, opening hours Tuesday to Saturday 10:00 to 18:00, phone and email (contact, footer).
- "Prices include VAT" and the company form S.L. (footer).

## Known limits
- The form and the designer send nothing. Connect a form service or a shop before publishing.
- The patterns and making sections hold the screen for 310svh and 420svh; on short or landscape phone screens the stage is tight.
- The opening field is made of about two hundred small elements and sorts them with a script on every refresh; on slow phones the first scroll can feel heavier than the rest of the page.
- The decorative tile chips in the projects collage are hidden from screen readers; the captions carry the project facts.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the scroll animations do not run: the opening field stays whole, the patterns floor rests in Checker, the making steps wrap into a grid, the sample board sits in colour order, the size squares sit apart, the contact frame is in place and the wheel scrolls natively. The load-in and the two small tile loops still play in Firefox, not with reduced motion.
- The patterns list marks the current layout at fixed points of the scroll for four layouts; a fifth layout would need new flips in the motion CSS and a new point in the patterns scene in `lib/motion/scenes.js`.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Inset left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0a1a35, `secondary` #b8144a, `claret` #74152a, `signal` #c22a26, `tangerine` #ef6420, `tertiary` #ebb52a, `ochre` #a6772b, `fern` #17853a, `caption` #0b4a66, `cobalt` #0a4597, `lido` #0b9ad6, `mist` #a5c5c9, `slate` #7a96b4. Fonts: `font-pliant`, `font-instrument-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__glyph`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
