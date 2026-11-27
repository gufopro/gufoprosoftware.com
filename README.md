# gufoprosoftware.com

GufoPro Software web sitesi. GitHub Pages `main` dalındaki `docs/` klasöründen yayınlanır.

- Haber eklemek: `content/haberler/YYYY-AA-GG-baslik.md` (front matter: title, date, summary, image) → `node build.js`
- Oyun eklemek: `build.js` içindeki `GAMES` listesine ekle → `node build.js`
- Görseller: `src/img/`, stil: `src/site.css`
- `docs/` klasörü üretilir, elle düzenlenmez. `app-ads.txt`, `CNAME`, `sitemap.xml` de build ile oluşur.
