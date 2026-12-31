THE REAL LFO — V1.1
Music, Lighting, Technology.
thereallfo.com

==================================================
DEVELOPMENT & DEPLOYMENT
==================================================

Repository branches:

- main — Live production website.
- development — Development, testing and upcoming features.

Always make and test changes on the development branch before merging into main.

Open index.html with VS Code Live Server to preview the website locally.

To test on a mobile device, connect to the same local network and access Live Server using the computer's local IP address and Live Server port.

Commit & Sync changes regularly to preserve development progress on GitHub.

When changes are ready for production:

1. Commit and sync the development branch.
2. Merge development into main.
3. Push the updated main branch to GitHub.
4. Allow GitHub Pages to complete deployment.
5. Verify the live website on desktop and mobile.
6. Create a GitHub Release for the new version.

GitHub Pages publishes from the root of the main branch.

==================================================
WEBSITE CONFIGURATION
==================================================

config.json
- Profile information and artwork.
- Brands and ventures.
- Business contact information.
- Payment and support links.
- Personal and business social media links.

music.json
- Latest music release.
- Album artwork.
- Streaming platform links.
- DJ mixes and live sets.

events.json
- Upcoming events and collaborations.
- Copy an existing event as a template.
- Set enabled to true or false.
- Set expires to an ISO date/time or leave it empty.
- Image paths are relative to the website root.

index.html
- Main website structure.
- Section headings.
- Search engine metadata.
- Social sharing metadata.
- Favicon and stylesheet references.

==================================================
SPECIAL STATUS CARD
==================================================

Introduced in V1.1, the special status card allows temporary announcements to replace the normal upcoming events content.

The Upcoming Events & Collaborations heading remains unchanged.

The status card is designed to be modular, independently styled and easily removable.

FILES

statuscard.json
- Enable/disable control.
- Scheduled start date.
- Scheduled expiration date.

statuscard.js
- Scheduling logic.
- Status card rendering.
- Animated SVG perimeter.

statuscard.css
- Banner dimensions.
- Angular artwork clipping.
- LED chase animations.
- Border colors and glow effects.

assets/statuscard/
- Dedicated status card artwork and supporting assets.

SCHEDULING

Example statuscard.json:

    {
      "enabled": true,
      "start": "2027-02-01",
      "expires": "2027-02-19"
    }

Configuration behavior:

- enabled: false — Always hidden.
- enabled: true — Display when within the scheduled dates.
- start: "" — No scheduled start date.
- expires: "" — No scheduled expiration date.
- Both dates blank — Controlled solely by enabled.

Dates use YYYY-MM-DD format and Mountain Time (America/Denver).

The start date is the first day the card is visible.

The expiration date is the first day the card is hidden.

Scheduled changes take effect on the visitor's next page load. No additional deployment is required when a scheduled date is reached.

When the card is disabled, outside its scheduled dates, or unable to load its configuration or artwork, the normal upcoming events functionality is restored.

CUSTOMIZATION

To create a new themed status card, update the dedicated artwork, JavaScript and CSS as needed.

The current implementation is specifically designed for the Love Burn theme and does not include a general-purpose theme engine.

Animation speed, colors, dimensions and visual effects are controlled within the dedicated status card files.

TEMPORARY DISABLE

Set enabled to false in statuscard.json.

Commit and deploy the change to production.

PERMANENT REMOVAL

1. Remove the STATUSCARD BEGIN/END block from index.html.
2. Remove the STATUSCARD BEGIN/END integration block from script.js.
3. Delete statuscard.json.
4. Delete statuscard.js.
5. Delete statuscard.css.
6. Delete assets/statuscard/.
7. Test the normal upcoming events functionality.

No other website styling or functionality should require modification.

==================================================
VERSIONING & BACKUPS
==================================================

Version numbering:

- Major release: V2.0.0
- Feature release: V1.1.0
- Minor fix: V1.1.1

Use GitHub Releases to preserve stable production versions.

Download the release source code ZIP and retain an independent backup outside the working repository.

Avoid storing duplicate version folders within the repository.

==================================================
CHANGELOG
==================================================

V1.1 — Branding & Special Status Card

- Renamed My Projects to Brands & Ventures.
- Renamed Find Me Online to Stay Connected.
- Refined Low Frequency Productions branding.
- Updated metadata to Music, Lighting, Technology.
- Introduced the modular special status card.
- Added custom Love Burn beachfront artwork.
- Added an animated angular LED-style perimeter.
- Added cyan, purple and amber chase effects.
- Optimized banner proportions and animation speed.
- Added manual enable/disable control.
- Added automatic start and expiration dates.
- Preserved existing upcoming events functionality.
- Established separate production and development branches.
- Validated desktop and mobile layouts.

V1.0 — Initial Public Release

- Established TheRealLFO.com personal brand hub.
- Configured GitHub Pages hosting and custom domain.
- Removed legacy featured and Music configuration.
- Removed abandoned popup expansion animation.
- Removed duplicate SVG construction.
- Retained original popup entrance animation and all other working animations.
- Formatted JSON and edited JavaScript blocks.
- Updated fallback text.
- Removed empty music descriptions.
- Optimized images with dedicated icons.
- Retained existing destinations, email subjects and event templates.