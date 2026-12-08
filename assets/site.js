/* Emirex Games — language switcher + mobile menu.
   No cookies, no analytics, no third-party requests. The only thing stored is the chosen
   language code in localStorage ("emirex.lang"), and only after the visitor picks one. */
(function () {
  "use strict";
  var LANGS = ["en", "tr", "nb", "sv"];
  var NAMES = { en: "English", tr: "Türkçe", nb: "Norsk bokmål", sv: "Svenska" };

  var T = {
    en: {
      "skip": "Skip to content",
      "nav.home": "Home", "nav.games": "Games", "nav.privacy": "Privacy Policy", "nav.terms": "Terms of Service",
      "nav.contact": "Contact & Support", "nav.deletion": "Data Deletion", "nav.menu": "Menu", "nav.lang": "Language",
      "foot.tag": "Independent mobile game studio.",
      "foot.studio": "Studio", "foot.legal": "Legal",
      "foot.rights": "All rights reserved.",
      "foot.nocookies": "This website uses no cookies, analytics or trackers.",
      "home.eyebrow": "Independent game studio",
      "home.lead": "We craft polished, fair and focused mobile games. Our first titles are in development.",
      "home.cta.games": "Explore our games", "home.cta.contact": "Contact us",
      "home.values.title": "How we build games",
      "home.values.sub": "Simple principles we hold ourselves to.",
      "home.v1.t": "Fair play", "home.v1.p": "No pay-to-win. Scores on our planned leaderboards are verified on our servers.",
      "home.v2.t": "Respect for privacy", "home.v2.p": "We collect as little as possible and say exactly what we do in plain language.",
      "home.v3.t": "Crafted details", "home.v3.p": "Premium visuals, careful game balance and smooth play on phones and tablets.",
      "home.games.title": "Our games", "home.games.sub": "All titles are in development and not yet released.",
      "home.games.all": "See all games",
      "soon": "Coming Soon",
      "games.title": "Games", "games.sub": "Our portfolio. None of these games has been released yet.",
      "games.note": "Store links will appear here only when a game is actually published.",
      "g.gravity99": "A number-merging puzzle game for iOS and Android.",
      "g.batak": "A card game based on the classic trick-taking game Batak.",
      "g.puzzle": "A puzzle game.",
      "g.pulsegrid": "Details coming soon.",
      "g.pinball": "A pinball game.",
      "g.poker": "A poker card game.",
      "g.privacy": "Privacy Policy",
      "g.privacy.soon": "Privacy policy will be published before release.",
      "nf.title": "Page not found", "nf.p": "The page you are looking for does not exist or has moved.", "nf.home": "Back to home",
      "upd": "Last updated", "eff": "Effective date", "g99pp": "Gravity99 — Privacy Policy", "ddr": "Data Deletion Request"
    },
    tr: {
      "skip": "İçeriğe geç",
      "nav.home": "Ana Sayfa", "nav.games": "Oyunlar", "nav.privacy": "Gizlilik Politikası", "nav.terms": "Kullanım Koşulları",
      "nav.contact": "İletişim ve Destek", "nav.deletion": "Veri Silme", "nav.menu": "Menü", "nav.lang": "Dil",
      "foot.tag": "Bağımsız mobil oyun stüdyosu.",
      "foot.studio": "Stüdyo", "foot.legal": "Yasal",
      "foot.rights": "Tüm hakları saklıdır.",
      "foot.nocookies": "Bu web sitesi çerez, analitik ya da takip aracı kullanmaz.",
      "home.eyebrow": "Bağımsız oyun stüdyosu",
      "home.lead": "Özenli, adil ve odaklı mobil oyunlar geliştiriyoruz. İlk oyunlarımız geliştirme aşamasında.",
      "home.cta.games": "Oyunlarımızı keşfedin", "home.cta.contact": "Bize ulaşın",
      "home.values.title": "Oyunlarımızı nasıl yapıyoruz",
      "home.values.sub": "Kendimize koyduğumuz basit ilkeler.",
      "home.v1.t": "Adil oyun", "home.v1.p": "Parayla kazanma yok. Planlanan sıralamalarımızdaki skorlar sunucularımızda doğrulanır.",
      "home.v2.t": "Gizliliğe saygı", "home.v2.p": "Olabildiğince az veri toplarız ve ne yaptığımızı açık bir dille anlatırız.",
      "home.v3.t": "Özenli ayrıntılar", "home.v3.p": "Premium görseller, dikkatli oyun dengesi, telefon ve tablette akıcı oynanış.",
      "home.games.title": "Oyunlarımız", "home.games.sub": "Bütün oyunlar geliştirme aşamasında, henüz yayımlanmadı.",
      "home.games.all": "Bütün oyunlar",
      "soon": "Çok Yakında",
      "games.title": "Oyunlar", "games.sub": "Portföyümüz. Bu oyunların hiçbiri henüz yayımlanmadı.",
      "games.note": "Mağaza bağlantıları yalnızca bir oyun gerçekten yayımlandığında burada görünecek.",
      "g.gravity99": "iOS ve Android için sayı birleştirmeli bulmaca oyunu.",
      "g.batak": "Klasik el almalı Batak oyununa dayanan bir kart oyunu.",
      "g.puzzle": "Bir bulmaca oyunu.",
      "g.pulsegrid": "Ayrıntılar yakında.",
      "g.pinball": "Bir langırt (pinball) oyunu.",
      "g.poker": "Bir poker kart oyunu.",
      "g.privacy": "Gizlilik Politikası",
      "g.privacy.soon": "Gizlilik politikası yayından önce yayımlanacak.",
      "nf.title": "Sayfa bulunamadı", "nf.p": "Aradığınız sayfa yok ya da taşındı.", "nf.home": "Ana sayfaya dön",
      "upd": "Son güncelleme", "eff": "Yürürlük tarihi", "g99pp": "Gravity99 — Gizlilik Politikası", "ddr": "Veri Silme Talebi"
    },
    nb: {
      "skip": "Hopp til innhold",
      "nav.home": "Hjem", "nav.games": "Spill", "nav.privacy": "Personvernerklæring", "nav.terms": "Vilkår for bruk",
      "nav.contact": "Kontakt og støtte", "nav.deletion": "Sletting av data", "nav.menu": "Meny", "nav.lang": "Språk",
      "foot.tag": "Uavhengig mobilspillstudio.",
      "foot.studio": "Studio", "foot.legal": "Juridisk",
      "foot.rights": "Alle rettigheter forbeholdt.",
      "foot.nocookies": "Dette nettstedet bruker ingen informasjonskapsler, analyse eller sporing.",
      "home.eyebrow": "Uavhengig spillstudio",
      "home.lead": "Vi lager gjennomarbeidede, rettferdige og fokuserte mobilspill. Våre første titler er under utvikling.",
      "home.cta.games": "Utforsk spillene våre", "home.cta.contact": "Kontakt oss",
      "home.values.title": "Slik lager vi spill",
      "home.values.sub": "Enkle prinsipper vi holder oss til.",
      "home.v1.t": "Rettferdig spill", "home.v1.p": "Ingen «pay-to-win». Poengsummer på våre planlagte topplister verifiseres på våre servere.",
      "home.v2.t": "Respekt for personvern", "home.v2.p": "Vi samler inn så lite som mulig og forklarer tydelig hva vi gjør.",
      "home.v3.t": "Gjennomarbeidede detaljer", "home.v3.p": "Førsteklasses grafikk, nøye balanse og jevn spilling på mobil og nettbrett.",
      "home.games.title": "Spillene våre", "home.games.sub": "Alle titler er under utvikling og ennå ikke lansert.",
      "home.games.all": "Se alle spill",
      "soon": "Kommer snart",
      "games.title": "Spill", "games.sub": "Vår portefølje. Ingen av disse spillene er lansert ennå.",
      "games.note": "Butikklenker vises her først når et spill faktisk er publisert.",
      "g.gravity99": "Et puslespill der du slår sammen tall, for iOS og Android.",
      "g.batak": "Et kortspill basert på det klassiske stikkspillet Batak.",
      "g.puzzle": "Et puslespill.",
      "g.pulsegrid": "Detaljer kommer snart.",
      "g.pinball": "Et flipperspill.",
      "g.poker": "Et pokerkortspill.",
      "g.privacy": "Personvernerklæring",
      "g.privacy.soon": "Personvernerklæringen publiseres før lansering.",
      "nf.title": "Fant ikke siden", "nf.p": "Siden du leter etter finnes ikke eller er flyttet.", "nf.home": "Tilbake til forsiden",
      "upd": "Sist oppdatert", "eff": "Gjelder fra", "g99pp": "Gravity99 — Personvernerklæring", "ddr": "Forespørsel om sletting av data"
    },
    sv: {
      "skip": "Hoppa till innehåll",
      "nav.home": "Hem", "nav.games": "Spel", "nav.privacy": "Integritetspolicy", "nav.terms": "Användarvillkor",
      "nav.contact": "Kontakt och support", "nav.deletion": "Radering av data", "nav.menu": "Meny", "nav.lang": "Språk",
      "foot.tag": "Oberoende mobilspelstudio.",
      "foot.studio": "Studio", "foot.legal": "Juridiskt",
      "foot.rights": "Alla rättigheter förbehållna.",
      "foot.nocookies": "Den här webbplatsen använder inga kakor, ingen analys och ingen spårning.",
      "home.eyebrow": "Oberoende spelstudio",
      "home.lead": "Vi skapar genomarbetade, rättvisa och fokuserade mobilspel. Våra första titlar är under utveckling.",
      "home.cta.games": "Utforska våra spel", "home.cta.contact": "Kontakta oss",
      "home.values.title": "Så bygger vi spel",
      "home.values.sub": "Enkla principer vi håller oss till.",
      "home.v1.t": "Rättvist spel", "home.v1.p": "Ingen ”pay-to-win”. Poäng på våra planerade topplistor verifieras på våra servrar.",
      "home.v2.t": "Respekt för integritet", "home.v2.p": "Vi samlar in så lite som möjligt och berättar tydligt vad vi gör.",
      "home.v3.t": "Genomarbetade detaljer", "home.v3.p": "Förstklassig grafik, noggrann balans och smidigt spel på mobil och surfplatta.",
      "home.games.title": "Våra spel", "home.games.sub": "Alla titlar är under utveckling och ännu inte släppta.",
      "home.games.all": "Se alla spel",
      "soon": "Kommer snart",
      "games.title": "Spel", "games.sub": "Vår portfölj. Inget av dessa spel har släppts ännu.",
      "games.note": "Butikslänkar visas här först när ett spel faktiskt har publicerats.",
      "g.gravity99": "Ett pusselspel där du slår ihop tal, för iOS och Android.",
      "g.batak": "Ett kortspel baserat på det klassiska sticktagningsspelet Batak.",
      "g.puzzle": "Ett pusselspel.",
      "g.pulsegrid": "Detaljer kommer snart.",
      "g.pinball": "Ett flipperspel.",
      "g.poker": "Ett pokerkortspel.",
      "g.privacy": "Integritetspolicy",
      "g.privacy.soon": "Integritetspolicyn publiceras före lansering.",
      "nf.title": "Sidan hittades inte", "nf.p": "Sidan du söker finns inte eller har flyttats.", "nf.home": "Tillbaka till startsidan",
      "upd": "Senast uppdaterad", "eff": "Gäller från", "g99pp": "Gravity99 — Integritetspolicy", "ddr": "Begäran om radering av data"
    }
  };

  var KEY = "emirex.lang";
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(l) { try { localStorage.setItem(KEY, l); } catch (e) { /* private mode: ignore */ } }

  function pick() {
    var q = /[?&]lang=([a-z]{2})/.exec(location.search);
    if (q && LANGS.indexOf(q[1]) >= 0) return q[1];
    var s = stored();
    if (s && LANGS.indexOf(s) >= 0) return s;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    nav = nav.toLowerCase();
    if (nav.indexOf("tr") === 0) return "tr";
    if (nav.indexOf("nb") === 0 || nav.indexOf("no") === 0 || nav.indexOf("nn") === 0) return "nb";
    if (nav.indexOf("sv") === 0) return "sv";
    return "en";
  }

  function apply(lang) {
    var dict = T[lang] || T.en;
    document.documentElement.lang = lang;
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      var v = dict[k] != null ? dict[k] : T.en[k];
      if (v != null) els[i].textContent = v;
    }
    var attrs = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < attrs.length; j++) {
      var a = attrs[j].getAttribute("data-i18n-aria");
      if (dict[a]) attrs[j].setAttribute("aria-label", dict[a]);
    }
    // Long-form blocks: show the block for this language; fall back to English + a translated note.
    var blocks = document.querySelectorAll("[data-lang-block]");
    if (blocks.length) {
      var has = document.querySelector('[data-lang-block="' + lang + '"]');
      var show = has ? lang : "en";
      for (var b = 0; b < blocks.length; b++) {
        blocks[b].classList.toggle("active", blocks[b].getAttribute("data-lang-block") === show);
      }
      var notes = document.querySelectorAll("[data-lang-note]");
      for (var n = 0; n < notes.length; n++) notes[n].classList.toggle("active", notes[n].getAttribute("data-lang-note") === lang);
    }
    var t = document.querySelector("[data-title-" + lang + "]");
    if (t) document.title = t.getAttribute("data-title-" + lang);
    var sel = document.getElementById("lang-select");
    if (sel) sel.value = lang;
  }

  document.documentElement.classList.add("js");
  document.addEventListener("DOMContentLoaded", function () {
    var sel = document.getElementById("lang-select");
    if (sel) {
      sel.innerHTML = "";
      for (var i = 0; i < LANGS.length; i++) {
        var o = document.createElement("option");
        o.value = LANGS[i]; o.textContent = LANGS[i].toUpperCase() + " · " + NAMES[LANGS[i]];
        sel.appendChild(o);
      }
      sel.addEventListener("change", function () { store(sel.value); apply(sel.value); });
    }
    apply(pick());

    var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var y = document.querySelectorAll("[data-year]");
    for (var k = 0; k < y.length; k++) y[k].textContent = String(new Date().getFullYear());
  });
})();
