// GufoPro Software site generator. Run: node build.js  -> writes the site into docs/
// Add a news post: drop a .md file into content/haberler/ (front matter: title, date, summary, image) and rebuild.
// Add a game: add an entry to GAMES below.
const fs = require("fs"), path = require("path");
const { marked } = require("marked");

const SITE = {
  name: "GufoPro Software",
  domain: "https://gufoprosoftware.com",
  email: "gufoprosoftware@gmail.com",
  legal: "Gufo Production Medya ve Ajans Hizmetleri Ltd. Şti.",
  desc: "GufoPro Software; mobil oyunlar, mobil uygulamalar ve web yazılımları geliştiren bir yazılım stüdyosu.",
};

const GAMES = [{
  slug: "civciv-kurtar",
  name: "Civciv Kurtar: Zeka Bulmacası",
  short: "Tilkilere yakalanmadan bütün civcivleri kurtar! Şansa değil mantığa dayanan renkli bir zekâ bulmacası.",
  icon: "/img/civciv-kurtar-ikon.png",
  shots: [1, 2, 3, 4].map(i => `/img/civciv-ekran-${i}.jpg`),
  status: "Google Play incelemesinde",
  play: "", // Play Store link once live, e.g. https://play.google.com/store/apps/details?id=com.gufo.civcivkurtar
  pkg: "com.gufo.civcivkurtar",
  tags: ["Bulmaca", "Mantık", "Ücretsiz", "Android · iOS yakında"],
  facts: [["Tür", "Bulmaca / Mantık"], ["Platform", "Android (iOS yakında)"], ["Fiyat", "Ücretsiz (reklamlı)"], ["Yaş", "PEGI 3"], ["Dil", "Türkçe"]],
  body: `
## Nasıl oynanır?

Her bölümde renkli bir tahtada civcivler saklanıyor; geri kalan kutularda ise sinsi tilkiler bekliyor.

- Her satırda, her sütunda ve her renkte **tam 1 civciv** vardır.
- Civcivler birbirine dokunmaz, çaprazdan bile.
- Civciv olmadığından emin olduğun kutulara çarpı koy, doğru kutuyu iki kez dokunarak aç.
- Tilkiye 3 kez yakalanırsan bölüm biter.

## Neler var?

- **Sonsuz bölüm:** 5×5'ten başlayıp 10×10'a kadar büyüyen tahtalar
- **Günlük turnuva:** Her gün 4 aşamalı yeni bir yarış ve sıralama
- **Taktik kartları:** Kilit, Sıkıştırma, İkili kilit ve daha fazlası
- **Ödüller:** Hazine sandıkları, altın, alev ve unvanlar
- **Kişiselleştirme:** Civcivini şapkalar, gözlükler ve aksesuarlarla süsle
- **İnternetsiz oyun:** Kısa molalar için ideal, sakin bir beyin egzersizi
`,
}];

const ICONS = {
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="6"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.01M9 6.5h.01"/><path d="M8 14l-2 2 2 2M16 14l2 2-2 2"/></svg>',
};

// Owl mark ("gufo" = owl): body in ink, amber eyes and beak.
const OWL = (cls = "") => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 8l11 9h18l11-9v30c0 11-9 20-20 20S12 49 12 38z" fill="var(--ink)"/><circle cx="23.5" cy="31" r="9" fill="var(--bg)"/><circle cx="40.5" cy="31" r="9" fill="var(--bg)"/><circle cx="24.5" cy="31" r="4.6" fill="var(--accent)"/><circle cx="39.5" cy="31" r="4.6" fill="var(--accent)"/><circle cx="25.5" cy="30" r="1.6" fill="var(--ink)"/><circle cx="38.5" cy="30" r="1.6" fill="var(--ink)"/><path d="M29 40h6l-3 5z" fill="var(--accent)"/></svg>`;

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtDate = d => new Date(d + "T12:00:00Z").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

function layout({ title, desc = SITE.desc, url, nav, body, image = "/img/civciv-kurtar-tanitim.jpg" }) {
  const full = title ? `${title} | ${SITE.name}` : `${SITE.name} — Oyun ve yazılım stüdyosu`;
  const L = (href, label, key) => `<a href="${href}"${nav === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.domain}${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE.domain}${url}"><meta property="og:image" content="${SITE.domain}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#16181f">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Figtree:wght@400;600;700&display=swap">
<link rel="stylesheet" href="/site.css">
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="/">${OWL()}<span>GufoPro<small>Software</small></span></a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menü</button>
  <nav class="nav" id="nav">${L("/", "Ana sayfa", "home")}${L("/oyunlar/", "Oyunlar", "games")}${L("/haberler/", "Haberler", "news")}${L("/hakkimizda/", "Hakkımızda", "about")}${L("/iletisim/", "İletişim", "contact")}</nav>
</div></header>
<main>
${body}
</main>
<footer><div class="wrap">
  <div><a class="brand" href="/">${OWL()}<span>GufoPro<small>Software</small></span></a><p style="margin-top:14px;max-width:38ch">Mobil oyunlar, mobil uygulamalar ve web yazılımları geliştiriyoruz.</p></div>
  <div><h4>Site</h4><ul><li><a href="/oyunlar/">Oyunlar</a></li><li><a href="/haberler/">Haberler</a></li><li><a href="/hakkimizda/">Hakkımızda</a></li><li><a href="/iletisim/">İletişim</a></li></ul></div>
  <div><h4>Yasal</h4><ul>${GAMES.map(g => `<li><a href="/oyunlar/${g.slug}/gizlilik/">${esc(g.name.split(":")[0])} gizlilik</a></li>`).join("")}<li><span>${SITE.email}</span></li></ul></div>
  <p class="legal">© ${new Date().getFullYear()} ${SITE.legal}. GufoPro Software, Gufo Production'ın yazılım markasıdır.</p>
</div></footer>
<script>
(function(){var b=document.querySelector(".menu-btn"),n=document.getElementById("nav");if(!b)return;b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)})})();
document.querySelectorAll("[data-copy]").forEach(function(btn){btn.addEventListener("click",function(){var t=btn.getAttribute("data-copy");var done=function(){btn.textContent="Kopyalandı ✓";setTimeout(function(){btn.textContent="Kopyala"},1800)};if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,function(){})}})});
</script>
</body>
</html>`;
}

function readPosts() {
  const dir = "content/haberler";
  return fs.readdirSync(dir).filter(f => f.endsWith(".md")).map(f => {
    const raw = fs.readFileSync(path.join(dir, f), "utf8");
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const meta = {};
    m[1].split("\n").forEach(l => { const i = l.indexOf(":"); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
    return { ...meta, slug: f.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, ""), html: marked.parse(m[2]) };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

const postCard = p => `<a class="card" href="/haberler/${p.slug}/">${p.image ? `<img class="thumb" src="${p.image}" alt="" loading="lazy">` : ""}<time datetime="${p.date}">${fmtDate(p.date)}</time><h3>${esc(p.title)}</h3><p class="muted">${esc(p.summary || "")}</p></a>`;

const playBtn = g => g.play
  ? `<a class="btn btn-primary" href="${g.play}" rel="noopener">Google Play'den indir</a>`
  : `<span class="btn btn-primary" aria-disabled="true">Çok yakında Google Play'de</span>`;

const pages = {};
const posts = readPosts();

// Home
const g0 = GAMES[0];
pages["index.html"] = layout({ url: "/", nav: "home", body: `
<section class="hero"><div class="wrap">
  <div>
    <p class="eyebrow">Oyun ve yazılım stüdyosu</p>
    <h1 style="margin-top:14px">Akıllı oyunlar,<br><em>işe yarayan</em> yazılımlar.</h1>
    <p class="lead">GufoPro Software; mobil oyunlar, mobil uygulamalar ve web yazılımları tasarlayıp geliştirir.</p>
    <div class="cta"><a class="btn btn-primary" href="/oyunlar/">Oyunlarımız</a><a class="btn btn-ghost" href="/iletisim/">Proje için yazın</a></div>
  </div>
  <div class="hero-art" aria-hidden="true">
    <div class="grid-art">${"s,,a,,,d,,s,,,,a,d,,s,".split(",").map(c => `<span class="${c}"></span>`).join("")}</div>
    ${OWL("owl")}
  </div>
</div></section>

<section class="block" style="padding-top:24px"><div class="wrap">
  <div class="section-head"><div><p class="eyebrow">Öne çıkan oyun</p><h2 style="margin-top:10px">${esc(g0.name)}</h2></div></div>
  <div class="feature">
    <div class="txt">
      <img class="icon" src="${g0.icon}" alt="${esc(g0.name)} simgesi" width="88" height="88">
      <p style="font-size:1.2rem">${esc(g0.short)}</p>
      <div class="tags">${g0.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px">${playBtn(g0)}<a class="btn" style="color:var(--deep-ink);border-color:rgba(255,255,255,.25)" href="/oyunlar/${g0.slug}/">Oyunu incele</a></div>
    </div>
    <div class="shots">${g0.shots.slice(0, 3).map(s => `<img src="${s}" alt="" loading="lazy" width="540" height="960">`).join("")}</div>
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><p class="eyebrow">Ne yapıyoruz</p><h2 style="margin-top:10px">Fikirden mağazaya, uçtan uca.</h2></div><p class="muted">Tasarım, geliştirme, mağaza yayını ve reklam/analitik kurulumu — hepsini tek ekipte yapıyoruz.</p></div>
  <div class="cards">
    <div class="card"><div class="ic">${ICONS.game}</div><h3>Mobil oyunlar</h3><p class="muted">Kısa molalar için tasarlanmış, öğrenmesi kolay ama bırakması zor bulmaca ve beceri oyunları.</p></div>
    <div class="card"><div class="ic">${ICONS.phone}</div><h3>Mobil uygulamalar</h3><p class="muted">Android ve iOS için iş takibinden içerik uygulamalarına kadar kullanışlı, hızlı uygulamalar.</p></div>
    <div class="card"><div class="ic">${ICONS.web}</div><h3>Web yazılımları</h3><p class="muted">Kurumlara özel paneller, harita ve belge araçları, rezervasyon ve yönetim sistemleri.</p></div>
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><p class="eyebrow">Haberler</p><h2 style="margin-top:10px">Stüdyodan son notlar</h2></div><a class="btn btn-ghost" href="/haberler/">Tüm haberler</a></div>
  <div class="cards">${posts.slice(0, 3).map(postCard).join("")}</div>
</div></section>

<section class="block"><div class="wrap">
  <div class="band"><div><h2>Aklınızda bir uygulama mı var?</h2><p style="margin-top:8px;font-size:1.1rem">Fikrinizi anlatın, birlikte yol haritasını çıkaralım.</p></div><a class="btn" href="/iletisim/">İletişime geçin</a></div>
</div></section>` });

// Games list
pages["oyunlar/index.html"] = layout({ title: "Oyunlar", url: "/oyunlar/", nav: "games", desc: "GufoPro Software tarafından geliştirilen mobil oyunlar.", body: `
<div class="wrap"><div class="page-head"><p class="eyebrow">Oyunlar</p><h1 style="margin-top:12px">Oyunlarımız</h1><p>Mantığı, dikkati ve biraz da şansı… pardon, sadece mantığı çalıştıran oyunlar.</p></div>
<div class="cards">${GAMES.map(g => `<a class="card" href="/oyunlar/${g.slug}/"><img src="${g.icon}" alt="" width="88" height="88" style="width:88px;border-radius:22px"><h3>${esc(g.name)}</h3><p class="muted">${esc(g.short)}</p><div class="tags"><span class="tag light">${esc(g.status)}</span></div></a>`).join("")}
<div class="card" style="border-style:dashed;justify-content:center;align-items:flex-start"><p class="eyebrow">Sırada</p><h3>Yeni oyunlar yolda</h3><p class="muted">Duyurular için haberler sayfasını takip edin.</p></div></div>
</div>` });

// Game detail + privacy
for (const g of GAMES) {
  pages[`oyunlar/${g.slug}/index.html`] = layout({ title: g.name, url: `/oyunlar/${g.slug}/`, nav: "games", desc: g.short, body: `
<div class="wrap"><div class="page-head">
  <div class="game-head"><img src="${g.icon}" alt="${esc(g.name)} simgesi" width="120" height="120">
  <div class="meta"><p class="eyebrow">${esc(g.status)}</p><h1 style="font-size:clamp(2rem,4.5vw,3.2rem)">${esc(g.name)}</h1><p style="margin:0">${esc(g.short)}</p></div></div>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">${playBtn(g)}<a class="btn btn-ghost" href="/oyunlar/${g.slug}/gizlilik/">Gizlilik politikası</a></div>
</div>
<div class="shots-row">${g.shots.map((s, i) => `<img src="${s}" alt="${esc(g.name)} ekran görüntüsü ${i + 1}" loading="lazy" width="540" height="960">`).join("")}</div>
<div class="two-col"><div class="prose">${marked.parse(g.body)}</div>
<aside class="side"><h3>Bilgiler</h3><dl>${g.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><p class="muted" style="font-size:.9rem">Destek ve veri silme talepleri: <strong>${SITE.email}</strong></p></aside></div>
</div>` });
}
pages["oyunlar/civciv-kurtar/gizlilik/index.html"] = layout({ title: "Civciv Kurtar Gizlilik Politikası / Privacy Policy", url: "/oyunlar/civciv-kurtar/gizlilik/", nav: "games",
  desc: "Civciv Kurtar: Zeka Bulmacası gizlilik politikası (Türkçe ve İngilizce).", body: `
<div class="wrap"><div class="page-head"><p class="eyebrow">Gizlilik · Privacy</p><h1 style="margin-top:12px;font-size:clamp(2rem,4.5vw,3.2rem)">Gizlilik Politikası</h1></div>
<div class="prose">${marked.parse(fs.readFileSync("content/gizlilik-civciv-kurtar.md", "utf8"))}</div></div>` });

// News
pages["haberler/index.html"] = layout({ title: "Haberler", url: "/haberler/", nav: "news", desc: "GufoPro Software'den oyun ve uygulama duyuruları.", body: `
<div class="wrap"><div class="page-head"><p class="eyebrow">Haberler</p><h1 style="margin-top:12px">Duyurular</h1><p>Yeni oyunlar, güncellemeler ve stüdyodan haberler.</p></div>
<div class="cards">${posts.map(postCard).join("")}</div></div>` });
for (const p of posts) {
  pages[`haberler/${p.slug}/index.html`] = layout({ title: p.title, url: `/haberler/${p.slug}/`, nav: "news", desc: p.summary, image: p.image, body: `
<div class="wrap"><div class="page-head"><p class="eyebrow"><a href="/haberler/" style="color:inherit">Haberler</a> · <time datetime="${p.date}">${fmtDate(p.date)}</time></p><h1 style="margin-top:12px;font-size:clamp(2rem,4.5vw,3.2rem);max-width:22ch">${esc(p.title)}</h1>${p.summary ? `<p>${esc(p.summary)}</p>` : ""}</div>
<article class="prose">${p.html}</article></div>` });
}

// About & contact
pages["hakkimizda/index.html"] = layout({ title: "Hakkımızda", url: "/hakkimizda/", nav: "about", body: `
<div class="wrap"><div class="page-head"><p class="eyebrow">Hakkımızda</p><h1 style="margin-top:12px">Gece de gören bir stüdyo.</h1><p>“Gufo” İtalyancada baykuş demek. Biz de adımız gibi detayları kaçırmayan, sabırlı ve meraklı bir ekibiz.</p></div>
<div class="prose">
<p>GufoPro Software, ${SITE.legal} bünyesinde kurulan yazılım markasıdır. Medya ve havacılık projelerinde yıllardır edindiğimiz tecrübeyi; oyunlara, mobil uygulamalara ve kurumlara özel web yazılımlarına taşıyoruz.</p>
<h2>Nasıl çalışıyoruz?</h2>
<ul><li><strong>Önce oyuncu ve kullanıcı:</strong> İlk dakikada anlaşılan, uzun süre keyif veren deneyimler.</li><li><strong>Sade ve hızlı:</strong> Küçük boyutlu, internet olmadan da çalışabilen uygulamalar.</li><li><strong>Şeffaf veri kullanımı:</strong> Yalnızca gerekli veriyi topluyor, gizlilik politikalarımızı açıkça yayınlıyoruz.</li></ul>
<h2>Şirket bilgileri</h2>
<div class="table-scroll"><table><tr><th>Ünvan</th><td>${SITE.legal}</td></tr><tr><th>Marka</th><td>GufoPro Software</td></tr><tr><th>Google Play geliştirici adı</th><td>GufoPro Software Co.</td></tr><tr><th>Kurumsal site</th><td><a href="https://www.gufopro.com" rel="noopener">gufopro.com</a></td></tr><tr><th>E-posta</th><td>${SITE.email}</td></tr></table></div>
</div></div>` });

pages["iletisim/index.html"] = layout({ title: "İletişim", url: "/iletisim/", nav: "contact", body: `
<div class="wrap"><div class="page-head"><p class="eyebrow">İletişim</p><h1 style="margin-top:12px">Bize yazın</h1><p>Proje teklifleri, oyunlarımızla ilgili destek ve veri silme talepleri için e-posta adresimiz:</p></div>
<div style="max-width:560px;display:grid;gap:16px">
<div class="copy-row"><code>${SITE.email}</code><button class="btn btn-ghost" style="padding:10px 14px;margin-left:auto" type="button" data-copy="${SITE.email}">Kopyala</button></div>
<p class="muted">Oyun desteği için yazarken oyunun adını ve oyundaki takma adınızı eklerseniz daha hızlı yardımcı olabiliriz. Genellikle 1–2 iş günü içinde dönüş yapıyoruz.</p>
</div></div>` });

pages["404.html"] = layout({ title: "Sayfa bulunamadı", url: "/404.html", body: `
<div class="wrap"><div class="page-head"><p class="eyebrow">404</p><h1 style="margin-top:12px">Bu sayfa bir tilkiye yakalandı.</h1><p>Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.</p><div style="margin-top:24px"><a class="btn btn-primary" href="/">Ana sayfaya dön</a></div></div></div>` });

// Write output
const OUT = "docs";
fs.rmSync(OUT, { recursive: true, force: true });
for (const [f, html] of Object.entries(pages)) { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), html); }
fs.cpSync("src", OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "favicon.svg"), OWL().replace('class=""', 'xmlns="http://www.w3.org/2000/svg"').replace(/var\(--ink\)/g, "#16181f").replace(/var\(--bg\)/g, "#f7f5f0").replace(/var\(--accent\)/g, "#e8a317"));
fs.writeFileSync(path.join(OUT, "app-ads.txt"), "google.com, pub-4272916120733286, DIRECT, f08c47fec0942fa0\n");
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.domain}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "CNAME"), "gufoprosoftware.com\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
const urls = Object.keys(pages).filter(f => f !== "404.html").map(f => "/" + f.replace(/index\.html$/, ""));
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE.domain}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log("Built", Object.keys(pages).length, "pages ->", OUT);
