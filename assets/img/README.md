# Images / الصور

كل الصور هنا مؤقتة (placeholder). استبدل أي صورة بصورتك **بنفس الاسم بالظبط** ومن غير ما تغير أي كود.
Every image here is a placeholder. Drop your file over it with the exact same filename; no code change needed.

Tips:
- Keep JPGs under ~200 KB (export at quality 75-80, e.g. squoosh.app). Most visitors are on mobile data.
- Keep the same aspect ratio, or the image will be cropped (`object-fit: cover`).
- After replacing, commit to `main`; the GitHub Action republishes the site in about a minute. GitHub Pages caches files for ~10 minutes.

| File | Size (recommended) | Ratio | Where it appears |
|---|---|---|---|
| `hero-box.jpg` | 1000 × 1000 | 1:1 | Hero, first thing on the page (box art) |
| `box-front.jpg` | 800 × 1000 | 4:5 | "جوه العلبة" section, box front |
| `box-open.jpg` | 800 × 1000 | 4:5 | "جوه العلبة" section, open box (desktop only, ≥1024px) |
| `baraey.jpg` | 800 × 800 | 1:1 | Characters section, برعي portrait |
| `basyouni.jpg` | 800 × 800 | 1:1 | Characters section, بسيوني portrait |
| `card-back.jpg` | 500 × 700 | 5:7 | "جرّب كارت" section, the face-down deck |
| `gallery-1.jpg` … `gallery-6.jpg` | 800 × 1000 | 4:5 | Gallery (swipe on mobile, 3-column grid on desktop) |
| `review-1.jpg` … `review-3.jpg` | 540 × 960 | 9:16 | Reviews section. Only shown if listed in `config.js` → `reviews`, e.g. `{ image: "review-1.jpg" }` |
| `logo.png` | 512 × 512, transparent | 1:1 | Top bar, footer, browser tab icon (favicon) |
| `og-image.jpg` | 1200 × 630 | 1.91:1 | Preview when the link is shared on WhatsApp / Instagram / Facebook (not visible on the page) |

Note: WhatsApp caches link previews. After replacing `og-image.jpg`, re-scrape it at https://developers.facebook.com/tools/debug/ so the new preview shows.
