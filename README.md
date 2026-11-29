# TechCam data pack (no tools)

## Contents
- `public/category-icons/` 15 category icon images (SVG)
- `public/data/techcam-data.json` all 15 categories with icons, images and Khmer names
- `public/seed-loader.js` fills localStorage from the JSON on first load (never overwrites your products)

## Setup
1. Merge the `public/` folder into your project's `public/` folder.
2. Add `<script src="/seed-loader.js"></script>` in index.html BEFORE your app script.
3. Commit and push.

Note: data still lives in each visitor's localStorage. Do not commit passwords, orders or customer data.
