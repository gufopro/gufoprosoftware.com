// GufoPro Software site generator (Apple-inspired design). Run: node build.js -> writes the site into docs/
// News: drop a .md file into content/haberler/ (front matter: title, date, summary, image) and rebuild.
// Games: add an entry to GAMES below.
const fs = require("fs"), path = require("path");
const { marked } = require("marked");

const SITE = {
  name: "GufoPro Software",
  domain: "https://gufoprosoftware.com",
  email: "gufoprosoftware@gmail.com",
  legal: "Gufo Production Medya ve Ajans Hizmetleri Ltd. Şti.",
  desc: "GufoPro Software; mobil oyunlar, mobil uygulamalar ve web yazılımları geliştiren bir yazılım stüdyosu.",
};

// G logo (traced from the brand mark)
const GD = fs.readFileSync("src/logo-g.d", "utf8").trim();
const G = (cls = "") => `<svg class="${cls}" viewBox="90 90 332 332" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${GD}"/></svg>`;

const GAMES = [{
  slug: "civciv-kurtar",
  name: "Civciv Kurtar",
  full: "Civciv Kurtar: Zeka Bulmacası",
  tagline: "Tilkilere yakalanmadan bütün civcivleri kurtar.",
  short: "Şansa değil mantığa dayanan renkli bir zekâ bulmacası. Ücretsiz, sonsuz bölüm, her gün yeni turnuva.",
  icon: "/img/civciv-kurtar-ikon.png",
  gallery: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `/img/civciv-tanitim-${i}.jpg`),
  status: "Çok yakında",
  play: "", // Play Store link once live: https://play.google.com/store/apps/details?id=com.gufo.civcivkurtar
  chips: ["Bulmaca", "Ücretsiz", "8 dil", "Android · iOS yakında"],
  feats: [["∞", "Sonsuz bölüm. 5×5'ten 10×10'a git gide zorlaşan tahtalar."], ["4", "aşamalı günlük turnuva. Kolaydan zora, tek deneme, sıralamada yerini al."], ["40+", "şapka, gözlük ve aksesuar ile civcivini giydir."], ["8", "dil desteği. Türkçe, İngilizce, İspanyolca, Portekizce, Almanca, Fransızca, Rusça, Endonezce."], ["0", "zorunlu reklam. Reklam izlemek her zaman senin seçimin, oyun hiç bölünmez."], ["💡", "Akıllı ipuçları. Takıldığında sıradaki hamleyi mantığıyla gösterir."]],
  how: ["Her satırda, her sütunda ve her renkte tam 1 civciv vardır.", "Civcivler birbirine dokunmaz, çaprazdan bile.", "Emin olduğun kutulara çarpı koy, civcivi bulduğun kutuyu iki kez dokunarak aç.", "Tilkiye 3 kez yakalanırsan bölüm biter. Tahmin yok, her adım mantıkla çözülür."],
  specs: [["Tür", "Bulmaca · Mantık"], ["Platform", "Android (iOS yakında)"], ["Fiyat", "Ücretsiz (isteğe bağlı reklamlı)"], ["Yaş sınırı", "PEGI 3"], ["Diller", "8 dil"], ["Paket", "com.gufo.civcivkurtar"]],
}];


const APPS = [{
  slug: "dijital-adisyon",
  name: "Dijital Adisyon",
  tagline: "İnternetsiz kafe ve restoran adisyonu. Aylık abonelik yok.",
  short: "Masalar, siparişler, hesap bölme, gün sonu ve raporlar. Garsonlar kendi telefonundan ücretsiz sipariş girer. 14 gün ücretsiz dene, beğenirsen tek seferlik ödemeyle ömür boyu kullan.",
  icon: "/img/dijital-adisyon-ikon.png",
  gallery: [1, 2, 4, 5, 6, 7].map(i => `/img/dijital-adisyon-tablet-${i}.jpg`),
  phones: [1, 3, 7, 8].map(i => `/img/dijital-adisyon-telefon-${i}.jpg`),
  play: "", // Play Store link once live: https://play.google.com/store/apps/details?id=com.gufopro.dijitaladisyon
  chips: ["Kafe & Restoran", "14 gün ücretsiz", "Abonelik yok", "İnternet gerekmez", "TR · EN · DE"],
  feats: [
    ["✓", "Adisyonlarını dijital tut. Masalar, siparişler ve hesaplar tek ekranda."],
    ["÷", "Hesabı dilediğin gibi böl: ürün bazlı, serbest tutar ya da eşit bölme. Fazla tahsilat imkânsız."],
    ["0 ₺", "Garson uygulaması ücretsiz. Garsonlar kendi telefonundan sipariş girer, sipariş anında kasaya düşer."],
    ["+", "Görselli menü ve ürüne özel ekstralar (şurup, süt, sos…)."],
    ["3", "rapor türü: günlük, haftalık, aylık. Nakit, kart, ikram ve en çok satanlar."],
    ["0", "internet gerekir. Bütün veriler kendi cihazında kalır, bağlantı kopsa da çalışır."],
  ],
  specs: [["Kategori", "İş · Kafe ve restoran"], ["Platform", "Android telefon ve tablet (iPhone ve iPad yakında)"], ["Fiyat", "14 gün ücretsiz, sonra tek seferlik 199 TL"], ["Garson uygulaması", "Ücretsiz"], ["Diller", "Türkçe, İngilizce, Almanca"], ["Paket", "com.gufopro.dijitaladisyon"]],
}];

const CSSV = require("crypto").createHash("md5").update(fs.readFileSync("src/site.css")).digest("hex").slice(0, 8);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtDate = d => new Date(d + "T12:00:00Z").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

function layout({ title, desc = SITE.desc, url, nav, body, image = "/img/civciv-yatay-1.jpg", subnav = "" }) {
  const full = title ? `${title} – ${SITE.name}` : `${SITE.name} – Oyun ve yazılım stüdyosu`;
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
<meta name="theme-color" content="#fbfbfd" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#161617" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/site.css?v=${CSSV}">
</head>
<body>
<header class="gnav"><div class="wrap">
  <a class="logo" href="/" aria-label="GufoPro Software ana sayfa">${G()}<span>GufoPro</span></a>
  <button class="mbtn" type="button" aria-expanded="false" aria-controls="nav">Menü</button>
  <nav id="nav">${L("/oyunlar/", "Oyunlar", "games")}${L("/uygulamalar/", "Uygulamalar", "apps")}${L("/oyunlar/civciv-kurtar/", "Civciv Kurtar", "civciv")}${L("/haberler/", "Haberler", "news")}${L("/hakkimizda/", "Hakkımızda", "about")}${L("/iletisim/", "İletişim", "contact")}</nav>
</div></header>
${subnav}
<main>
${body}
</main>
<footer><div class="wrap">
  <p class="note">Oyunlarımız ücretsizdir; reklam izlemek her zaman isteğe bağlıdır. Uygulamalarımız reklamsızdır. Google Play ve Google Play logosu Google LLC'nin ticari markalarıdır.</p>
  <div class="cols">
    <div><h4>Keşfet</h4><ul><li><a href="/oyunlar/">Oyunlar</a></li><li><a href="/haberler/">Haberler</a></li></ul></div>
    <div><h4>Oyunlar</h4><ul>${GAMES.map(g => `<li><a href="/oyunlar/${g.slug}/">${esc(g.name)}</a></li>`).join("")}</ul></div>
    <div><h4>Uygulamalar</h4><ul>${APPS.map(a => `<li><a href="/uygulamalar/${a.slug}/">${esc(a.name)}</a></li>`).join("")}</ul></div>
    <div><h4>Yasal</h4><ul>${GAMES.map(g => `<li><a href="/oyunlar/${g.slug}/gizlilik/">${esc(g.name)} gizlilik</a></li>`).join("")}${APPS.map(a => `<li><a href="/uygulamalar/${a.slug}/gizlilik/">${esc(a.name)} gizlilik</a></li>`).join("")}</ul></div>
    <div><h4>GufoPro</h4><ul><li><a href="/hakkimizda/">Hakkımızda</a></li><li><a href="/iletisim/">İletişim</a></li></ul></div>
  </div>
  <div class="legal"><span>Telif hakkı © ${new Date().getFullYear()} ${SITE.legal}. Tüm hakları saklıdır.</span><span class="brand">${G()}GufoPro Software · Türkiye</span></div>
</div></footer>
<script>
(function(){var b=document.querySelector(".mbtn"),n=document.getElementById("nav");if(b)b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);b.textContent=o?"Kapat":"Menü"})})();
document.querySelectorAll("[data-copy]").forEach(function(btn){btn.addEventListener("click",function(){var t=btn.getAttribute("data-copy");if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){btn.textContent="Kopyalandı";setTimeout(function(){btn.textContent="E-postayı kopyala"},1800)},function(){})}})});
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
const postCard = p => `<a class="card" href="/haberler/${p.slug}/">${p.image ? `<img class="thumb" src="${p.image}" alt="" loading="lazy">` : ""}<div class="body"><span class="k">${fmtDate(p.date)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary || "")}</p></div></a>`;
const playCta = (g, cls = "btn") => g.play ? `<a class="${cls}" href="${g.play}" rel="noopener">Google Play'den indir</a>` : `<span class="${cls}" aria-disabled="true">Yakında Google Play'de</span>`;

const pages = {};
const posts = readPosts();
const g0 = GAMES[0];

// Home
pages["index.html"] = layout({ url: "/", nav: "home", body: `
<section class="hero">
  <p class="eyebrow">GufoPro Software</p>
  <h1>Akıllı oyunlar.<br><span class="grad">İşe yarayan yazılımlar.</span></h1>
  <p class="lead">Mobil oyunlar, mobil uygulamalar ve web yazılımları tasarlıyor, geliştiriyor ve yayınlıyoruz.</p>
  <div class="ctas"><a class="more" href="/oyunlar/">Oyunlarımızı keşfedin</a><a class="more" href="/iletisim/">Projeniz için yazın</a></div>
  <div class="art"><img src="/img/civciv-yatay-1.jpg" alt="Civciv Kurtar oyun ekranı ve bölüm tahtaları" width="1600" height="900"></div>
</section>

<div class="tiles" style="margin-top:12px">
  <section class="tile dark">
    <img src="${g0.icon}" alt="" width="96" height="96" style="width:96px;border-radius:22px;margin:0 auto 18px">
    <h2>${esc(g0.name)}</h2>
    <p class="sub">Zeka bulmacası. <span style="color:var(--mint)">Ücretsiz.</span></p>
    <div class="ctas"><a class="more" href="/oyunlar/${g0.slug}/">Daha fazla bilgi</a>${g0.play ? `<a class="more" href="${g0.play}" rel="noopener">İndir</a>` : `<span style="color:#a1a1a6">Yakında Google Play'de</span>`}</div>
    <div class="phones"><img src="/img/civciv-tanitim-1.jpg" alt="" loading="lazy"><img src="/img/civciv-tanitim-3.jpg" alt="" loading="lazy"><img src="/img/civciv-tanitim-6.jpg" alt="" loading="lazy"></div>
  </section>
  <div class="half">
    <section class="tile"><img src="/img/dijital-adisyon-ikon.png" alt="" width="86" height="86" style="width:86px;border-radius:20px;margin:0 auto 18px"><h2>Dijital Adisyon</h2><p class="sub">İnternetsiz kafe adisyonu. Abonelik yok.</p><div class="ctas"><a class="more" href="/uygulamalar/dijital-adisyon/">Daha fazla bilgi</a></div><div class="img"><img src="/img/dijital-adisyon-tablet-1.jpg" alt="Dijital Adisyon masa ekranı" loading="lazy" style="border-radius:14px 14px 0 0"></div></section>
    <section class="tile black"><div class="icon" style="background:#1d1d1f">🧩</div><h2>Mobil oyunlar</h2><p class="sub" style="color:#a1a1a6">Öğrenmesi kolay, bırakması zor bulmaca ve beceri oyunları.</p><div class="ctas"><a class="more" href="/oyunlar/">Oyunlar</a></div><div class="glyph">🐣</div></section>
  </div>
  <div class="half">
    <section class="tile"><div class="icon">🌐</div><h2>Web yazılımları</h2><p class="sub">Kurumlara özel paneller, harita ve belge araçları, yönetim sistemleri.</p><div class="ctas"><a class="more" href="/iletisim/">Projenizi anlatın</a></div><div class="glyph">🗺️</div></section>
    <section class="tile" style="background:var(--navy);color:#f5f5f7"><div style="width:96px;height:96px;margin:0 auto 18px;color:var(--mint)">${G()}</div><h2>Fikirden mağazaya.</h2><p class="sub" style="color:#a1a1a6">Tasarım, geliştirme, mağaza yayını, reklam ve analitik kurulumu. Hepsi tek ekipte.</p><div class="ctas"><a class="more" href="/hakkimizda/">Hakkımızda</a></div></section>
  </div>
</div>

<section class="section">
  <div class="wrap wide">
    <h2 class="big">Stüdyodan haberler.</h2>
    <div class="cards">${posts.slice(0, 3).map(postCard).join("")}</div>
  </div>
</section>` });

// Games list
pages["oyunlar/index.html"] = layout({ title: "Oyunlar", url: "/oyunlar/", nav: "games", desc: "GufoPro Software tarafından geliştirilen mobil oyunlar.", body: `
<div class="wrap"><div class="phead"><p class="eyebrow">Oyunlar</p><h1>Mantığı çalıştıran oyunlar.</h1><p>Kısa molalar için tasarlandı. Saatlerce bırakamayacağın şekilde.</p></div></div>
<div class="tiles">${GAMES.map(g => `<section class="tile dark"><img src="${g.icon}" alt="" style="width:110px;border-radius:26px;margin:0 auto 18px"><h2>${esc(g.name)}</h2><p class="sub">${esc(g.tagline)}</p><div class="ctas"><a class="more" href="/oyunlar/${g.slug}/">Daha fazla bilgi</a></div><div class="img"><img src="/img/civciv-yatay-2.jpg" alt="" loading="lazy" style="border-radius:18px 18px 0 0"></div></section>`).join("")}
<section class="tile" style="padding-bottom:52px"><h2>Yeni oyunlar yolda.</h2><p class="sub" style="color:var(--ink-2)">Duyurular için haberleri takip edin.</p><div class="ctas"><a class="more" href="/haberler/">Haberler</a></div></section></div>
<div style="height:60px"></div>` });

// Game page (product page)
for (const g of GAMES) {
  const sub = `<div class="subnav"><div class="wrap"><strong>${esc(g.name)}</strong><div class="sp"><a href="/oyunlar/${g.slug}/gizlilik/">Gizlilik</a>${playCta(g, "btn sm")}</div></div></div>`;
  pages[`oyunlar/${g.slug}/index.html`] = layout({ title: g.full, url: `/oyunlar/${g.slug}/`, nav: "civciv", desc: g.short, image: "/img/civciv-yatay-1.jpg", subnav: sub, body: `
<section class="prod"><div class="wrap">
  <img class="appicon" src="${g.icon}" alt="${esc(g.name)} simgesi" width="132" height="132">
  <h1>${esc(g.name)}</h1>
  <p class="tag">${esc(g.tagline)}</p>
  <div class="badges">${g.chips.map(c => `<span class="chip">${c}</span>`).join("")}</div>
  <div class="ctas">${playCta(g)}<a class="more" href="#nasil">Nasıl oynanır</a></div>
</div>
<div class="gallery" aria-label="Ekran görüntüleri">${g.gallery.map((s, i) => `<img src="${s}" alt="${esc(g.name)} tanıtım görseli ${i + 1}" loading="lazy" width="540" height="960">`).join("")}</div>
</section>
<section class="section alt"><div class="wrap">
  <h2 class="big">Küçük tahta. <span class="grad">Büyük fikirler.</span></h2>
  <p class="intro">${esc(g.short)}</p>
  <div class="feat">${g.feats.map(([b, t]) => `<div><b class="g">${b}</b><span>${t}</span></div>`).join("")}</div>
</div></section>
<section class="section" id="nasil"><div class="wrap">
  <h2 class="big">Nasıl oynanır?</h2>
  <p class="intro">Dört kural. Sonsuz bulmaca.</p>
  <div class="how">${g.how.map((t, i) => `<div><i>${i + 1}</i><span>${t}</span></div>`).join("")}</div>
</div></section>
<section class="section alt"><div class="wrap">
  <h2 class="big">Teknik bilgiler.</h2>
  <div class="specs">${g.specs.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join("")}<div><span>Destek ve veri silme</span><span>${SITE.email}</span></div><div><span>Gizlilik</span><span><a href="/oyunlar/${g.slug}/gizlilik/">Gizlilik politikası</a></span></div></div>
</div></section>` });
}
pages["oyunlar/civciv-kurtar/gizlilik/index.html"] = layout({ title: "Civciv Kurtar Gizlilik Politikası / Privacy Policy", url: "/oyunlar/civciv-kurtar/gizlilik/", nav: "civciv",
  desc: "Civciv Kurtar: Zeka Bulmacası gizlilik politikası (Türkçe ve İngilizce).", body: `
<div class="wrap"><div class="phead"><p class="eyebrow">Gizlilik · Privacy</p><h1>Gizlilik Politikası</h1></div>
<div class="prose">${marked.parse(fs.readFileSync("content/gizlilik-civciv-kurtar.md", "utf8")).replace(/class="btn btn-ghost"/g, 'class="btn ghost"')}</div></div>` });


// Apps list
const appPlay = (a, cls = "btn") => a.play ? `<a class="${cls}" href="${a.play}" rel="noopener">Google Play'den indir</a>` : `<span class="${cls}" aria-disabled="true">Yakında Google Play'de</span>`;
pages["uygulamalar/index.html"] = layout({ title: "Uygulamalar", url: "/uygulamalar/", nav: "apps", desc: "GufoPro Software tarafından geliştirilen mobil uygulamalar.", image: "/img/dijital-adisyon-tanitim.jpg", body: `
<div class="wrap"><div class="phead"><p class="eyebrow">Uygulamalar</p><h1>İşinizi kolaylaştıran uygulamalar.</h1><p>Sade, hızlı, reklamsız. İnternet olmadan da çalışır.</p></div></div>
<div class="tiles">${APPS.map(a => `<section class="tile"><img src="${a.icon}" alt="" style="width:110px;border-radius:26px;margin:0 auto 18px"><h2>${esc(a.name)}</h2><p class="sub">${esc(a.tagline)}</p><div class="ctas"><a class="more" href="/uygulamalar/${a.slug}/">Daha fazla bilgi</a></div><div class="img"><img src="/img/dijital-adisyon-tanitim.jpg" alt="" loading="lazy" style="border-radius:18px 18px 0 0"></div></section>`).join("")}</div>
<div style="height:60px"></div>` });

for (const a of APPS) {
  const sub = `<div class="subnav"><div class="wrap"><strong>${esc(a.name)}</strong><div class="sp"><a href="/uygulamalar/${a.slug}/gizlilik/">Gizlilik</a>${appPlay(a, "btn sm")}</div></div></div>`;
  pages[`uygulamalar/${a.slug}/index.html`] = layout({ title: `${a.name} – İnternetsiz kafe ve restoran adisyonu`, url: `/uygulamalar/${a.slug}/`, nav: "apps", desc: a.short, image: "/img/dijital-adisyon-tanitim.jpg", subnav: sub, body: `
<section class="prod"><div class="wrap">
  <img class="appicon" src="${a.icon}" alt="${esc(a.name)} simgesi" width="132" height="132">
  <h1>${esc(a.name)}</h1>
  <p class="tag">${esc(a.tagline)}</p>
  <div class="badges">${a.chips.map(c => `<span class="chip">${c}</span>`).join("")}</div>
  <div class="ctas">${appPlay(a)}<a class="more" href="#garson">Garson uygulaması</a></div>
</div>
<div class="gallery wide" aria-label="Tablet ekran görüntüleri">${a.gallery.map((s, i) => `<img src="${s}" alt="${esc(a.name)} tablet ekranı ${i + 1}" loading="lazy" width="1440" height="900">`).join("")}</div>
</section>
<section class="section alt"><div class="wrap">
  <h2 class="big">Kâğıt adisyona <span class="grad">son.</span></h2>
  <p class="intro">${esc(a.short)}</p>
  <div class="feat">${a.feats.map(([b, t]) => `<div><b class="g">${b}</b><span>${t}</span></div>`).join("")}</div>
</div></section>
<section class="section" id="garson"><div class="wrap">
  <h2 class="big">Garsonlar kendi telefonundan <span class="grad">sipariş girsin.</span></h2>
  <p class="intro">Garson uygulaması ücretsiz. Kasadaki kare kodu okutup eşleşin; siparişler internet olmadan, aynı Wi‑Fi üzerinden anında kasaya düşer. Lisans sadece kasada, bütün ekip tek ücretle kullanır.</p>
</div>
<div class="gallery" aria-label="Telefon ekran görüntüleri">${a.phones.map((s, i) => `<img src="${s}" alt="${esc(a.name)} telefon ekranı ${i + 1}" loading="lazy" width="540" height="960">`).join("")}</div>
</section>
<section class="section alt"><div class="wrap">
  <h2 class="big">Aylık abonelik yok. <span class="grad">Ömür boyu tek ücret.</span></h2>
  <p class="intro">14 gün bütün özellikleri ücretsiz dene. Beğenirsen sadece bir kere 199 TL öde, uygulama ömür boyu senin olsun.</p>
  <div class="specs">${a.specs.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join("")}<div><span>Destek</span><span>${SITE.email}</span></div><div><span>Gizlilik</span><span><a href="/uygulamalar/${a.slug}/gizlilik/">Gizlilik politikası</a></span></div></div>
  <p class="intro" style="font-size:15px;margin-top:28px">Dijital Adisyon fiş/fatura yazdırmaz, yazar kasa veya ÖKC yerine geçmez.</p>
</div></section>` });
  pages[`uygulamalar/${a.slug}/gizlilik/index.html`] = layout({ title: `${a.name} Gizlilik Politikası / Privacy Policy`, url: `/uygulamalar/${a.slug}/gizlilik/`, nav: "apps",
    desc: `${a.name} gizlilik politikası (Türkçe, İngilizce, Almanca).`, body: `
<div class="wrap"><div class="phead"><p class="eyebrow">Gizlilik · Privacy · Datenschutz</p><h1>Gizlilik Politikası</h1></div>
<div class="prose">${marked.parse(fs.readFileSync(`content/gizlilik-${a.slug}.md`, "utf8")).replace(/class="btn btn-ghost"/g, 'class="btn ghost"')}</div></div>` });
}

// News
pages["haberler/index.html"] = layout({ title: "Haberler", url: "/haberler/", nav: "news", desc: "GufoPro Software'den oyun ve uygulama duyuruları.", body: `
<div class="wrap wide"><div class="phead"><p class="eyebrow">Haberler</p><h1>Stüdyodan son notlar.</h1><p>Yeni oyunlar, güncellemeler ve duyurular.</p></div>
<div class="cards" style="margin:0 0 96px">${posts.map(postCard).join("")}</div></div>` });
for (const p of posts) {
  pages[`haberler/${p.slug}/index.html`] = layout({ title: p.title, url: `/haberler/${p.slug}/`, nav: "news", desc: p.summary, image: p.image, body: `
<div class="wrap"><div class="phead"><p class="eyebrow"><a href="/haberler/">Haberler</a> · ${fmtDate(p.date)}</p><h1 style="max-width:18ch;margin-left:auto;margin-right:auto">${esc(p.title)}</h1>${p.summary ? `<p>${esc(p.summary)}</p>` : ""}</div>
<article class="prose">${p.html}</article></div>` });
}

// About
pages["hakkimizda/index.html"] = layout({ title: "Hakkımızda", url: "/hakkimizda/", nav: "about", body: `
<section class="hero" style="padding-bottom:20px"><div style="width:110px;height:110px;margin:0 auto 22px;color:var(--ink)">${G()}</div>
  <p class="eyebrow">Hakkımızda</p><h1>Detayları<br><span class="grad">kaçırmayan</span> bir stüdyo.</h1>
  <p class="lead">GufoPro Software, ${SITE.legal} bünyesindeki yazılım markasıdır.</p></section>
<section class="section"><div class="wrap">
  <div class="feat" style="margin-top:0">
    <div><b class="g">Önce kullanıcı.</b><span>İlk dakikada anlaşılan, uzun süre keyif veren deneyimler tasarlıyoruz.</span></div>
    <div><b class="g">Sade ve hızlı.</b><span>Küçük boyutlu, internet olmadan da çalışabilen uygulamalar geliştiriyoruz.</span></div>
    <div><b class="g">Şeffaf.</b><span>Yalnızca gerekli veriyi topluyor, gizlilik politikalarımızı açıkça yayınlıyoruz.</span></div>
  </div>
  <div class="specs" style="margin-top:72px">
    <div><span>Ünvan</span><span>${SITE.legal}</span></div><div><span>Marka</span><span>GufoPro Software</span></div>
    <div><span>Google Play geliştirici adı</span><span>GufoPro Software Co.</span></div><div><span>Kurumsal site</span><span><a href="https://www.gufopro.com" rel="noopener">gufopro.com</a></span></div>
    <div><span>E-posta</span><span>${SITE.email}</span></div>
  </div>
</div></section>` });

// Contact
pages["iletisim/index.html"] = layout({ title: "İletişim", url: "/iletisim/", nav: "contact", body: `
<div class="wrap"><div class="phead"><p class="eyebrow">İletişim</p><h1>Konuşalım.</h1><p>Proje teklifleri, oyun desteği ve veri silme talepleri için bize yazın.</p></div>
<div class="mailbox"><span class="chip">E-posta</span><code>${SITE.email}</code><button class="btn" type="button" data-copy="${SITE.email}">E-postayı kopyala</button>
<p>Oyun desteği için oyunun adını ve oyundaki takma adınızı eklerseniz daha hızlı yardımcı olabiliriz. Genellikle 1–2 iş günü içinde dönüş yapıyoruz.</p></div></div>` });

pages["404.html"] = layout({ title: "Sayfa bulunamadı", url: "/404.html", body: `
<section class="hero" style="padding-bottom:120px"><p class="eyebrow">404</p><h1>Bu sayfa bir tilkiye yakalandı.</h1><p class="lead">Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.</p><div class="ctas"><a class="btn" href="/">Ana sayfaya dön</a></div></section>` });

// Write output
const OUT = "docs";
fs.rmSync(OUT, { recursive: true, force: true });
for (const [f, html] of Object.entries(pages)) { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), html); }
fs.cpSync("src", OUT, { recursive: true });
fs.rmSync(path.join(OUT, "logo-g.d"), { force: true });
fs.writeFileSync(path.join(OUT, "app-ads.txt"), "google.com, pub-4272916120733286, DIRECT, f08c47fec0942fa0\n");
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.domain}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "CNAME"), "gufoprosoftware.com\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
const urls = Object.keys(pages).filter(f => f !== "404.html").map(f => "/" + f.replace(/index\.html$/, ""));
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE.domain}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log("Built", Object.keys(pages).length, "pages ->", OUT);
