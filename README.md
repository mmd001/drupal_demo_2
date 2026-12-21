## Installation

1. Make sure you have Node.js (v18+ recommended) installed.
2. Navigate to your theme folder: `cd web/themes/custom/demo_theme_2`
3. Run: `npm i`
- `npm run build` — compiles and minifies CSS for production, outputs to `dist/`, generates SVG sprites.
- `npm run dev` — watches CSS/JS files, rebuilds automatically for development.

# CSS Folder Structure for Demo Theme 2
---

## Base Styles (`base/`)

This folder contains the foundational styles for the theme, such as CSS resets, normalization, and global base elements (like typography, headings, and basic HTML elements).

These styles ensure consistency across different browsers and provide a solid starting point for building components and layouts.

---

## Components (`components/`)

This folder holds styles for reusable UI components, such as buttons, cards, forms, modals, and other small, self-contained elements.

Each component should have its own file to make it easy to maintain, reuse, and override in different parts of the theme.

---

## Layouts (`layouts/`)

This folder contains styles that define the overall structure and layout of pages, such as grids, containers, headers, footers, and section arrangements.

Layout styles help organize components and pages consistently across the theme.

---

## Pages (`pages/`)

This folder contains styles specific to individual pages or page types, such as landing pages, dashboards, or content-specific layouts.

Page styles complement global and component styles by applying design adjustments unique to a particular page.

---

## Themes (`themes/`)

This folder is for alternative styling schemes, such as color palettes, dark mode, or other theme variations.

Theme styles allow switching or customizing the appearance of the site without changing the core component or layout styles.

---

## Main Entry File (`main.pcss`)

This is the main PostCSS entry file for the theme. It imports all other styles from base, components, layouts, pages, and themes folders.

It is the single file that should be included in the build process, ensuring all CSS is compiled into the final output.


## Updating SVG Icons

If you add new SVG icons to your icon pack (`dist/sprites/default-icons.svg`), you should increment the version in the Twig `<use>` href query parameter (`?v=0.0.0`) in the icon template (`demo_theme_2.icons.yml`).
