# Images / الصور

كل الصور هنا مؤقتة (placeholder). استبدل أي صورة بصورتك **بنفس الاسم بالظبط** ومن غير ما تغير أي كود.
Every image here is a placeholder. Drop your file over it with the exact same filename; no code change needed.

Tips:
- Keep JPGs under ~200 KB (export at quality 75-80, e.g. squoosh.app). Most visitors are on mobile data.
- Keep the same aspect ratio, or the image will be cropped (`object-fit: cover`).
- After replacing, commit to `main`; the GitHub Action republishes the site in about a minute. GitHub Pages caches files for ~10 minutes.

| File | Size (recommended) | Ratio | Where it appears |
|---|---|---|---|
| `hero-box.jpg` | 1000 × 1000 | 1:1 | Home (`index.html`), hero box art |
| `box-open.jpg` | 800 × 1000 | 4:5 | Home: small pill inside the headline, and the photo strip |
| `box-front.jpg` | 800 × 1000 | 4:5 | Home: photo strip "العلبة على الطبيعة" |
| `gallery-1.jpg` … `gallery-6.jpg` | 800 × 1000 | 4:5 | Home: photo strip (swipe sideways) |
| `baraey.jpg` | 800 × 800 | 1:1 | Home: character section, برعي |
| `basyouni.jpg` | 800 × 800 | 1:1 | Home: character section, بسيوني |
| `card-back.jpg` | 500 × 700 | 5:7 | Cards page (`cards.html`): the face-down deck and the back of every flipped card |
| `card-2.jpg` … `card-7.jpg` | 500 × 700 | 5:7 | Cards page: the face of each sample card. The number matches the card number in `config.js` → `sampleCards` |
| `review-1.jpg` … `review-3.jpg` | 540 × 960 | 9:16 | Feedback page (`feedback.html`). Only shown if listed in `config.js` → `reviews`, e.g. `{ image: "review-1.jpg", name: "..." }` |
| `logo.png` | 512 × 512, transparent | 1:1 | Header and footer on every page, browser tab icon |
| `og-image.jpg` | 1200 × 630 | 1.91:1 | Link preview on WhatsApp / Instagram / Facebook (not visible on the page) |

Note: WhatsApp caches link previews. After replacing `og-image.jpg`, re-scrape it at https://developers.facebook.com/tools/debug/ so the new preview shows.
