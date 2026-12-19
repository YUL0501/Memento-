# MEMENTO

MEMENTO is a fictional theatre-company website and world-building project. The visual direction combines a quiet beige/greige editorial layout with a dark stage, wine-red velvet curtain motifs, warm bulbs, and restrained antique-gold accents.

## Pages

- `index.html`: public-facing company site, performances, world setting, people, inquiry form, and reservation UI.
- `staff.html`: staff sign-in screen design.
- `staff-home.html`: separate staff-office dashboard and menu preview.

## Publish with GitHub Pages

1. Open the repository's **Settings** tab.
2. Select **Pages** in the left sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. After GitHub Pages finishes publishing, use the URL shown in the Pages settings. For this repository it is expected to be `https://yul0501.github.io/Memento-/`.

No build step or package installation is required.

## Before using it as a real company website

The production titles, dates, names, team details, and dashboard data are sample world-building content. Replace them with the official setting and current information.

The inquiry and reservation forms are front-end demonstrations only. They do not send, store, or process submissions. Connect a trusted form endpoint or a server-side booking system before accepting real inquiries or reservations.

The staff pages are visual prototypes, not a secure private portal. The sign-in screen does not authenticate credentials, and the staff dashboard is directly accessible. A real staff portal must use server-side authentication, authorization checks, secure sessions, and protected data routes. Do not use the prototype for real employee credentials or confidential information.

## Editing

The public site's styles and interactions are contained in `index.html`. The staff sign-in and staff dashboard each have their own HTML file and embedded styles/scripts. This keeps the prototype easy to edit without a frontend build tool.

## Added MEMENTO experience components

- `memento-enhancements.css` and `memento-enhancements.js` are separate enhancement components loaded by `index.html`.
- The entry curtain waits for the page's fonts and images (with a timeout fallback), then supports pointer/touch dragging on the gold cord and keyboard entry. It remembers entry for the current browser tab session.
- The ARCHIVE mega menu is driven by the editable `catalog` data array near the top of `memento-enhancements.js`. Add or edit category groups and their `items` there; each item supports a title, lead, body, cards, and timeline.
- The staff login overlay and internal portal are UI previews only.

## Important authentication limitation

GitHub Pages serves static files. It cannot securely verify employee passwords, issue protected server sessions, or enforce server-side authorization by itself. The staff password field is intentionally disabled and the login form does not send or store credentials. The portal can be opened only in clearly labelled UI-preview mode. Before real employee use, connect a trusted backend or identity provider and protect every internal API and data route server-side. Do not put passwords, API keys, or private employee data in this repository.
