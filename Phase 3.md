# MASTER ARCHITECTURE PLAN (PHASE 3: RESTRUCTURE & ALIGNMENT)
**Objective:** Finalize file structure, create legal pages, and implement the "Centered Nav" Header layout.

## PHASE 1: FILE SYSTEM MIGRATION (Crucial Step)
* **Action:** Rename and Repurpose existing files.
    1.  **RENAME** `live-tv.html` → `about.html`.
        * *Content Wipe:* Remove the grid/content. Replace with a clean "About Us" text section (Serif font, centered, max-width 800px).
    2.  **RENAME** `pricing.html` → `subscriptions.html`.
        * *Content:* Keep the Pricing Tables.
    3.  **RENAME** `vods.html` → `confirmation.html`.
        * *Content Wipe:* Remove VOD grids. Replace with a "Thank You" message: "Order Confirmed. Check your email for login details."
* **Update Navigation:** Update all `<a>` links in the Header/Footer to point to these new filenames.

## PHASE 2: NEW PAGE CREATION (Legal & Utility)
* **Create the following files** (inherit the global Header/Footer):
    1.  `refund-policy.html`
    2.  `privacy-policy.html`
    3.  `terms-of-use.html`
    4.  `404.html` (Error page: "404 - Signal Lost" with a "Return Home" button).
* **Content Style:** Minimalist, left-aligned legal text. Use a narrow container (`max-width: 700px`) so it looks like a legal document.

## PHASE 3: THE "UNICORN" HEADER LAYOUT (Center Alignment)
* **Goal:** Logo Left | Navigation Centered | Button Right.
* **CSS Grid Architecture (The Only Way to Center Perfectly):**
    * Target the `header .container` (or main header wrapper).
    * Display: `grid`.
    * Columns: `grid-template-columns: 1fr auto 1fr;` (This forces the middle column to be perfectly centered relative to the page, regardless of logo width).
    * **Column 1 (Logo):** `justify-self: start;`
    * **Column 2 (Nav Links):** `justify-self: center;`
    * **Column 3 (Free Trial Button):** `justify-self: end;`
* **Visuals:** Keep the "Academic Grey" background (`#f8f9fa`) and Serif fonts.

## PHASE 4: EXECUTION ORDER
1.  Perform the File Renaming & Content Wiping.
2.  Create the new Legal Pages.
3.  Update the `style.css` to apply the Header Grid Layout.
4.  Update the Navigation Links in `index.html` and all sub-pages.