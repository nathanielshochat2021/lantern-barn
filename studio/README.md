# Lantern Barn — Sanity Studio

This folder holds the **content schemas** for the Lantern Barn website. The
website reads from Sanity automatically once it's connected (see the main
[`README.md`](../README.md)). This guide spins up the **Studio** — the friendly
editor where the owner edits events, photos, and text with no code.

You only do this **once**. After that, the owner edits at a hosted URL.

---

## 1. Create the Studio

From your machine, in a folder **outside** the website repo (e.g. your Desktop):

```bash
npm create sanity@latest -- --template clean --create-project "Lantern Barn" --dataset production
```

- Log in / create a free Sanity account when prompted.
- Choose **JavaScript** (not TypeScript) to match these files.
- Say **yes** to creating the project; pick the `production` dataset.

When it finishes you'll have a new folder (the Studio). Note the **Project ID**
it prints — you'll need it for the website.

## 2. Drop in these schemas

Copy the three schema files from this folder into the Studio's `schemaTypes/`
(or `schemas/`) folder:

```
studio/schemas/siteSettings.js
studio/schemas/event.js
studio/schemas/product.js
studio/schemas/index.js
```

Then make the Studio use them. Open `sanity.config.js` in the Studio and set the
schema types, and make **Site Settings** a singleton so there's only ever one:

```js
import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes"; // path where you copied the files

export default defineConfig({
  name: "default",
  title: "Lantern Barn",
  projectId: "YOUR_PROJECT_ID",
  dataset: "production",
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Singleton: Site Settings
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(
                S.document().schemaType("siteSettings").documentId("siteSettings")
              ),
            S.divider(),
            S.documentTypeListItem("event").title("Events"),
            S.documentTypeListItem("product").title("Products"),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
```

## 3. Run it locally

```bash
cd your-studio-folder
npm install
npm run dev
```

Open http://localhost:3333, create the **Site Settings** document, and add a few
events and products to check everything looks right.

## 4. Deploy the hosted Studio for the owner

```bash
npx sanity deploy
```

Pick a hostname like `lanternbarn` → the owner edits at
**https://lanternbarn.sanity.studio**. Invite her as an **Editor**:

```bash
npx sanity invite
```

(or from https://sanity.io/manage → your project → Members → Invite).

## 5. Connect the website

In Vercel (website project) → **Settings → Environment Variables**, add:

```
NEXT_PUBLIC_SANITY_PROJECT_ID = <your project id>
NEXT_PUBLIC_SANITY_DATASET    = production
```

Redeploy. The site now pulls live content, and edits appear within ~60 seconds.

> The website's `cdn.sanity.io` images are already allow-listed, so uploaded
> photos render immediately — no extra config.

---

### The fields the owner will see

- **Site Settings** (one document): name, tagline, description, hero headline +
  subhead + image, address, phone, email, map link, Instagram, Facebook, opening
  hours, and a photo gallery.
- **Event**: title, slug, start/end time, location, recurring label, summary,
  rich-text body, image, and an RSVP/ticket URL.
- **Product**: title, slug, price, summary, description, main image, extra
  photos, featured toggle, sold-out toggle, and a Square checkout link.
