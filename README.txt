# REV STUDY — Website Starter

This is the first custom-coded front-end version of the REV STUDY website.

## Files
- `index.html` — page structure and content
- `styles.css` — visual design and mobile layout
- `script.js` — search, filters, language toggle and demo shopping bag

## Run it
1. Extract the ZIP file.
2. Open the `index.html` file in Chrome, Edge or Firefox.
3. To edit the code, open the folder in Visual Studio Code (free).

The website uses Google Fonts when an internet connection is available. The rest of the page is local.

## Important: demo stage
- The products shown are sample listings, not real downloadable products.
- Prices are placeholders set to Rs 0.00.
- The bag is a front-end demonstration only.
- There is no live payment processing, account system, database or automatic PDF delivery yet.
- The contact email is a placeholder (`hello@revstudy.mu`) and must be replaced with an address you control before launch.
- The brand name, domain, business registration and any required legal/tax details should be checked before commercial launch.

## Suggested next steps
1. Replace sample products with original resources you have reviewed and are ready to sell.
2. Decide how product files will be stored and delivered securely.
3. Research a payment provider that supports Mauritius and your intended business setup.
4. Add a backend or trusted digital-commerce service for orders, payments and downloads.
5. Publish the site using a free static hosting option once the content is ready.

You own and can edit these source files. Keep a backup copy as you develop.


## Stage 3 — separate product detail pages
- `product.html?product=dbms` and other product IDs open dedicated detail pages.
- `products-data.js` contains the sample catalogue data used by those pages.
- `product-page.js` loads the selected resource and powers its demo bag.
- The old product pop-up has been replaced with a separate webpage.

When replacing the original project, copy all files from this folder, including the new `product.html`, `products-data.js`, and `product-page.js`.

## Stage 4 — School learning section
- `school.html` is the dedicated School landing page for Grades 7–9.
- `school.js` lets visitors switch between Grades 7, 8 and 9 and view the planned subject areas.
- `learning-stage.css` contains the responsive styling for the learning-stage page.
- The School card on the homepage now opens `school.html`.
- Subject lists are initial planning categories and must be checked against the applicable Mauritian curriculum before products are published.
