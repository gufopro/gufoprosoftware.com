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
  name: "Civcivleri Kurtar",
  full: "Civcivleri Kurtar: Zeka Oyunu",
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
  play: "https://play.google.com/store/apps/details?id=com.gufopro.dijitaladisyon",
  appstore: "https://apps.apple.com/tr/app/dijital-adisyon-cafe-pos/id6840472261",
  chips: ["Kafe & Restoran", "Ömür boyu 249 TL", "14 gün ücretsiz", "Abonelik yok", "İnternet gerekmez", "iPhone · iPad · Android", "TR · EN · DE"],
  modules: [
    ["🍽️", "Masalar ve adisyonlar", ["Salon, bahçe, teras… alanlarını ve masa sayını kendin belirle", "Dolu ve boş masaları, tutarları ve açık kalma sürelerini tek ekranda gör", "Masa taşı, masaları birleştir", "Gel-al siparişlerini müşteri adıyla takip et"]],
    ["📝", "Siparişler saniyeler içinde", ["Menüne ürün fotoğrafı, fiyat ve ekstralar (şurup, süt, sos…) ekle", "İkram ve iptalleri sebebiyle kaydet", "Fiyat değiştirdiğinde açık hesaplar bozulmaz"]],
    ["💳", "Hesabı istediğin gibi böl", ["Ürün bazlı: herkes kendi siparişini öder", "Serbest tutar: \"Ben 500 veriyorum\"", "Eşit bölme: kalanı kişi sayısına böl", "Nakit ve kart ayrı kaydedilir, fazla tahsilat imkânsız", "Hazır iskonto seçenekleri (yüzde veya tutar)"]],
    ["📊", "Ciro ve raporlar", ["Günlük, haftalık, aylık ve tarih aralığı raporları", "Ciro, nakit/kart dağılımı, iskonto, ikram, iptal", "En çok satan ürünler", "Raporu tek dokunuşla Excel'e kopyala"]],
    ["🔒", "Gün sonu ve güvenlik", ["Kasadaki nakdi ve POS tutarını gir, farkı anında gör", "1 yönetici + 4 çalışan, 4 haneli PIN ile giriş", "Ayarlara sadece yönetici girebilir", "PIN unutulursa güvenlik sorularıyla sıfırla"]],
    ["📱", "Verilerin sende", ["Bütün veriler sadece kasadaki cihazda saklanır", "Hiçbir sunucuya gönderilmez, internet gerekmez", "İstersen yedeği USB belleğe, harici diske veya dosyalara al"]],
  ],
  faq: [
    ["249 TL bir kere mi ödeniyor?", "Evet. Aylık ya da yıllık abonelik yok. Bir kere 249 TL ödersin, uygulama ömür boyu senin. Sonradan ek paket ya da gizli ücret çıkmaz."],
    ["Satın almadan önce deneyebilir miyim?", "Evet. Uygulamayı indirdiğin andan itibaren 14 gün boyunca bütün özellikler ücretsiz açık. Beğenmezsen hiçbir ücret ödemezsin."],
    ["Deneme bitince verilerim silinir mi?", "Hayır. Masaların, menün ve raporların cihazında güvende kalır. Lisansı aldığın anda kaldığın yerden devam edersin."],
    ["Garsonlar için de ödeme yapmam gerekiyor mu?", "Hayır. Garson uygulaması ücretsiz. Lisans sadece kasadaki cihaz için alınır; bütün ekip aynı lisansla çalışır."],
    ["İnternet olmadan nasıl çalışıyor?", "Bütün veriler kasadaki cihazda tutulur. Garson telefonları kafenin Wi‑Fi'si üzerinden kasaya bağlanır; internet bağlantısı gerekmez."],
    ["Cihaz değiştirirsem lisansım ne olur?", "Satın alma Apple veya Google hesabına bağlıdır. Yeni cihazda aynı hesapla giriş yapıp \"Satın alımı geri yükle\" demen yeterli."],
    ["Fiş veya fatura yazdırıyor mu?", "Hayır. Dijital Adisyon bir sipariş ve hesap takip uygulamasıdır; yazar kasa veya ÖKC yerine geçmez."],
  ],
  feats: [
    ["✓", "Adisyonlarını dijital tut. Masalar, siparişler ve hesaplar tek ekranda."],
    ["÷", "Hesabı dilediğin gibi böl: ürün bazlı, serbest tutar ya da eşit bölme. Fazla tahsilat imkânsız."],
    ["0 ₺", "Garson uygulaması ücretsiz. Garsonlar kendi telefonundan sipariş girer, sipariş anında kasaya düşer."],
    ["+", "Görselli menü ve ürüne özel ekstralar (şurup, süt, sos…)."],
    ["3", "rapor türü: günlük, haftalık, aylık. Nakit, kart, ikram ve en çok satanlar."],
    ["0", "internet gerekir. Bütün veriler kendi cihazında kalır, bağlantı kopsa da çalışır."],
  ],
  specs: [["Kategori", "İş · Kafe ve restoran"], ["Platform", "iPhone, iPad, Android telefon ve tablet"], ["Fiyat", "14 gün ücretsiz, sonra tek seferlik 249 TL"], ["Garson uygulaması", "Ücretsiz"], ["Diller", "Türkçe, İngilizce, Almanca"], ["Paket", "com.gufopro.dijitaladisyon"]],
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
  <nav id="nav">${L("/oyunlar/", "Oyunlar", "games")}${L("/uygulamalar/", "Uygulamalar", "apps")}${L("/oyunlar/civciv-kurtar/", "Civcivleri Kurtar", "civciv")}${L("/haberler/", "Haberler", "news")}${L("/hakkimizda/", "Hakkımızda", "about")}${L("/iletisim/", "İletişim", "contact")}</nav>
</div></header>
${subnav}
<main>
${body}
</main>
<footer><div class="wrap">
  <p class="note">Oyunlarımız ücretsizdir; reklam izlemek her zaman isteğe bağlıdır. Uygulamalarımız reklamsızdır. Apple, App Store ve Apple logosu Apple Inc.'in; Google Play ve Google Play logosu Google LLC'nin ticari markalarıdır.</p>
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
const a0 = APPS[0];
const APPLE_SVG = `<svg viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>`;
const PLAY_SVG = `<svg viewBox="0 0 512 512" aria-hidden="true"><path fill="#00d7fe" d="M48 32 272 256 48 480c-9-5-16-15-16-28V60c0-13 7-23 16-28z"/><path fill="#ffce00" d="m352 176 76 44c25 14 25 58 0 72l-76 44-80-80z"/><path fill="#00f076" d="M48 32c6-4 15-5 24 0l280 144-80 80z"/><path fill="#f83448" d="M272 256 352 336 72 480c-9 5-18 4-24 0z"/></svg>`;
const storeBtns = (a, cls = "btn") => [
  a.appstore ? `<a class="${cls} store" href="${a.appstore}" rel="noopener">${APPLE_SVG}<span><small>Hemen indir</small>App Store</span></a>` : "",
  a.play ? `<a class="${cls} store" href="${a.play}" rel="noopener">${PLAY_SVG}<span><small>Hemen indir</small>Google Play</span></a>` : "",
].join("");

// Home
pages["index.html"] = layout({ url: "/", nav: "home", body: `
<section class="hero">
  <p class="eyebrow">GufoPro Software</p>
  <h1>Akıllı oyunlar.<br><span class="grad">İşe yarayan yazılımlar.</span></h1>
  <p class="lead">Mobil oyunlar, mobil uygulamalar ve web yazılımları tasarlıyor, geliştiriyor ve yayınlıyoruz.</p>
  <div class="ctas"><a class="more" href="/oyunlar/">Oyunlarımızı keşfedin</a><a class="more" href="/iletisim/">Projeniz için yazın</a></div>
  <div class="art"><img src="/img/civciv-yatay-1.jpg" alt="Civcivleri Kurtar oyun ekranı ve bölüm tahtaları" width="1600" height="900"></div>
</section>

<div class="tiles" style="margin-top:12px">
  <section class="tile dark">
    <img src="${g0.icon}" alt="" width="96" height="96" style="width:96px;border-radius:22px;margin:0 auto 18px">
    <h2>${esc(g0.name)}</h2>
    <p class="sub">Zeka bulmacası. <span style="color:var(--mint)">Ücretsiz.</span></p>
    <div class="ctas"><a class="more" href="/oyunlar/${g0.slug}/">Daha fazla bilgi</a>${g0.play ? `<a class="more" href="${g0.play}" rel="noopener">İndir</a>` : `<span style="color:#a1a1a6">Yakında Google Play'de</span>`}</div>
    <div class="phones"><img src="/img/civciv-tanitim-1.jpg" alt="" loading="lazy"><img src="/img/civciv-tanitim-3.jpg" alt="" loading="lazy"><img src="/img/civciv-tanitim-6.jpg" alt="" loading="lazy"></div>
  </section>
  <section class="tile promo">
    <img src="${a0.icon}" alt="" width="96" height="96" style="width:96px;border-radius:22px;margin:0 auto 18px">
    <h2>${esc(a0.name)}</h2>
    <p class="sub">Kafe ve restoranlar için internetsiz adisyon.<br><span class="hl">Ömür boyu sadece 249 TL.</span></p>
    <div class="ctas"><a class="more" href="/uygulamalar/${a0.slug}/">Daha fazla bilgi</a></div>
    <div class="stores">${storeBtns(a0, "btn")}</div>
    <div class="img"><a href="/uygulamalar/${a0.slug}/"><img src="/img/dijital-adisyon-reklam-fiyat.jpg" alt="Dijital Adisyon: Aylık abonelik yok, ömür boyu tek ücret 249 TL" width="1920" height="1080" loading="lazy"></a></div>
  </section>
  <div class="half">
    <section class="tile"><div class="icon">📱</div><h2>Mobil uygulamalar</h2><p class="sub">Sade, hızlı, reklamsız. İnternet olmadan da çalışan işletme uygulamaları.</p><div class="ctas"><a class="more" href="/uygulamalar/">Uygulamalar</a></div><div class="glyph">☕</div></section>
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
pages["oyunlar/civciv-kurtar/gizlilik/index.html"] = layout({ title: "Civcivleri Kurtar Gizlilik Politikası / Privacy Policy", url: "/oyunlar/civciv-kurtar/gizlilik/", nav: "civciv",
  desc: "Civcivleri Kurtar: Zeka Oyunu gizlilik politikası (Türkçe ve İngilizce).", body: `
<div class="wrap"><div class="phead"><p class="eyebrow">Gizlilik · Privacy</p><h1>Gizlilik Politikası</h1></div>
<div class="prose">${marked.parse(fs.readFileSync("content/gizlilik-civciv-kurtar.md", "utf8")).replace(/class="btn btn-ghost"/g, 'class="btn ghost"')}</div></div>` });


// Apps list
const appPlay = (a, cls = "btn") => a.play ? `<a class="${cls}" href="${a.play}" rel="noopener">Google Play'den indir</a>` : `<span class="${cls}" aria-disabled="true">Yakında Google Play'de</span>`;
pages["uygulamalar/index.html"] = layout({ title: "Uygulamalar", url: "/uygulamalar/", nav: "apps", desc: "GufoPro Software tarafından geliştirilen mobil uygulamalar.", image: "/img/dijital-adisyon-tanitim.jpg", body: `
<div class="wrap"><div class="phead"><p class="eyebrow">Uygulamalar</p><h1>İşinizi kolaylaştıran uygulamalar.</h1><p>Sade, hızlı, reklamsız. İnternet olmadan da çalışır.</p></div></div>
<div class="tiles">${APPS.map(a => `<section class="tile"><img src="${a.icon}" alt="" style="width:110px;border-radius:26px;margin:0 auto 18px"><h2>${esc(a.name)}</h2><p class="sub">${esc(a.tagline)}</p><p class="sub" style="font-weight:600">Ömür boyu 249 TL · 14 gün ücretsiz</p><div class="ctas"><a class="more" href="/uygulamalar/${a.slug}/">Daha fazla bilgi</a></div><div class="stores">${storeBtns(a)}</div><div class="img"><img src="/img/dijital-adisyon-reklam-fiyat.jpg" alt="" loading="lazy" style="border-radius:18px 18px 0 0"></div></section>`).join("")}</div>
<div style="height:60px"></div>` });

for (const a of APPS) {
  const sub = `<div class="subnav"><div class="wrap"><strong>${esc(a.name)}</strong><div class="sp"><a href="#fiyat">Fiyat</a><a href="#sss">SSS</a><a class="btn sm" href="#indir">249 TL · İndir</a></div></div></div>`;
  const ld = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: a.name, operatingSystem: "iOS, Android", applicationCategory: "BusinessApplication", offers: { "@type": "Offer", price: "249", priceCurrency: "TRY" }, description: a.short };
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faq.map(([q, t]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: t } })) };
  pages[`uygulamalar/${a.slug}/index.html`] = layout({ title: `${a.name} – Ömür boyu 249 TL, internetsiz kafe ve restoran adisyonu`, url: `/uygulamalar/${a.slug}/`, nav: "apps", desc: "Kafe ve restoranlar için internetsiz adisyon uygulaması. Aylık abonelik yok: 14 gün ücretsiz dene, tek seferlik 249 TL ile ömür boyu kullan. iPhone, iPad ve Android.", image: "/img/dijital-adisyon-reklam-kahve.jpg", subnav: sub, body: `
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
<section class="prod"><div class="wrap">
  <img class="appicon" src="${a.icon}" alt="${esc(a.name)} simgesi" width="132" height="132">
  <h1>${esc(a.name)}</h1>
  <p class="tag">${esc(a.tagline)}</p>
  <p class="pricetag"><b>249 TL</b> <span>tek seferlik · ömür boyu senin</span></p>
  <div class="badges">${a.chips.map(c => `<span class="chip">${c}</span>`).join("")}</div>
  <div class="stores">${storeBtns(a)}</div>
  <p class="small">14 gün bütün özellikler ücretsiz. Kredi kartı gerekmez.</p>
</div>
<div class="gallery wide" aria-label="Tablet ekran görüntüleri">${a.gallery.map((s, i) => `<img src="${s}" alt="${esc(a.name)} tablet ekranı ${i + 1}" loading="lazy" width="1440" height="900">`).join("")}</div>
</section>

<section class="pricehero" id="fiyat"><div class="wrap wide">
  <div class="ph-grid">
    <div class="ph-text">
      <span class="pill">☕ Ömür boyu lisans</span>
      <h2><span class="y">1 kahve</span> parasına<br>ömür boyu senin.</h2>
      <p>Aylık ödeme yok, sürpriz zam yok, ek paket yok. 14 gün ücretsiz dene, beğenirsen <b>bir kere 249 TL</b> öde; Dijital Adisyon sonsuza dek işletmenin olsun.</p>
      <ul class="ticks"><li>Bütün özellikler dahil</li><li>Garson uygulaması ücretsiz</li><li>Gelecek güncellemeler ücretsiz</li><li>Reklam yok, abonelik yok</li></ul>
    </div>
    <div class="ph-card">
      <span class="k">Dijital Adisyon · Ömür boyu</span>
      <div class="amt">249<small> TL</small></div>
      <span class="once">tek seferlik ödeme</span>
      <div class="stores col">${storeBtns(a)}</div>
      <span class="k2">İlk 14 gün ücretsiz</span>
    </div>
  </div>
</div></section>

<section class="section alt"><div class="wrap">
  <h2 class="big">Kâğıt adisyona <span class="grad">son.</span></h2>
  <p class="intro">${esc(a.short)}</p>
  <div class="feat">${a.feats.map(([b, t]) => `<div><b class="g">${b}</b><span>${t}</span></div>`).join("")}</div>
</div></section>

<section class="section"><div class="wrap wide">
  <h2 class="big">İhtiyacın olan <span class="grad">her şey dahil.</span></h2>
  <p class="intro">Hepsi 249 TL'lik tek lisansın içinde. Ek modül yok.</p>
  <div class="mods">${a.modules.map(([ic, h, items]) => `<div><i>${ic}</i><h3>${h}</h3><ul>${items.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div>
</div></section>

<section class="section alt" id="garson"><div class="wrap">
  <h2 class="big">Garsonlar kendi telefonundan <span class="grad">sipariş girsin.</span></h2>
  <p class="intro">Garson uygulaması ücretsiz. Kasadaki kare kodu okutup eşleşin; siparişler internet olmadan, aynı Wi‑Fi üzerinden anında kasaya düşer. Ekstra cihaz almana gerek yok.</p>
</div>
<div class="gallery" aria-label="Telefon ekran görüntüleri">${a.phones.map((s, i) => `<img src="${s}" alt="${esc(a.name)} telefon ekranı ${i + 1}" loading="lazy" width="540" height="960">`).join("")}</div>
</section>

<section class="section"><div class="wrap wide">
  <div class="banners">
    <img src="/img/dijital-adisyon-reklam-bol.jpg" alt="Hesabı istediğin gibi böl" loading="lazy" width="1920" height="1080">
    <img src="/img/dijital-adisyon-reklam-ciro.jpg" alt="Cironu hatasız takip et" loading="lazy" width="1920" height="1080">
    <img src="/img/dijital-adisyon-reklam-internet.jpg" alt="İnternet gerekmez" loading="lazy" width="1920" height="1080">
    <img src="/img/dijital-adisyon-reklam-kahve.jpg" alt="1 kahve parasına ömür boyu senin: 249 TL" loading="lazy" width="1920" height="1080">
  </div>
</div></section>

<section class="section alt"><div class="wrap">
  <h2 class="big">3 adımda <span class="grad">başla.</span></h2>
  <div class="how">
    <div><i>1</i><span><b>İndir.</b> App Store'dan ya da Google Play'den kasada kullanacağın tablete veya telefona kur.</span></div>
    <div><i>2</i><span><b>14 gün ücretsiz dene.</b> Masalarını ve menünü gir, garsonlarını kare kodla eşleştir. Bütün özellikler açık.</span></div>
    <div><i>3</i><span><b>Bir kere 249 TL öde.</b> Ömür boyu lisansı al, verilerin olduğu gibi kalsın, kaldığın yerden devam et.</span></div>
  </div>
</div></section>

<section class="section" id="sss"><div class="wrap">
  <h2 class="big">Sık sorulan sorular.</h2>
  <div class="faq">${a.faq.map(([q, t]) => `<details><summary>${esc(q)}</summary><p>${esc(t)}</p></details>`).join("")}</div>
</div></section>

<section class="section alt"><div class="wrap">
  <h2 class="big">Teknik bilgiler.</h2>
  <div class="specs">${a.specs.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join("")}<div><span>Destek</span><span>${SITE.email}</span></div><div><span>Gizlilik</span><span><a href="/uygulamalar/${a.slug}/gizlilik/">Gizlilik politikası</a></span></div></div>
</div></section>

<section class="cta-final" id="indir"><div class="wrap">
  <img src="${a.icon}" alt="" width="96" height="96">
  <h2>Bugün ücretsiz başla.<br><span class="y">Ömür boyu 249 TL.</span></h2>
  <div class="stores">${storeBtns(a)}</div>
  <p class="small">Dijital Adisyon fiş/fatura yazdırmaz, yazar kasa veya ÖKC yerine geçmez.</p>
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
