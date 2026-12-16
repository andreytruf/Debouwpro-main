import { company } from "./voorwaarden.mjs";
import { esc } from "./render.mjs";
export const notices = [
  {
    slug: "privacy",
    title: "Privacyverklaring",
    heading: "Zorgvuldig met<br>jouw <em>gegevens.</em>",
    lead: "Wat we verwerken, waarom we dat doen en hoe je jouw privacyrechten gebruikt.",
    summary: "",
    sections: [],
    links: [
      [
        "Privacyrechten — Autoriteit Persoonsgegevens",
        "https://autoriteitpersoonsgegevens.nl/themas/basis-avg/privacyrechten-avg",
      ],
      ["Cloudflare privacy", "https://www.cloudflare.com/privacypolicy/"],
      ["Google privacy", "https://policies.google.com/privacy?hl=nl"],
      ["Dropbox privacy", "https://www.dropbox.com/privacy"],
    ],
  },
  {
    slug: "cookieverklaring",
    title: "Cookieverklaring",
    heading: "Helder over<br><em>cookies.</em>",
    lead: "Lees hoe deze website omgaat met cookies en persoonsgegevens",
    summary:
      "De websitecode gebruikt geen cookies, browseropslag of trackers voor bezoekersmeting, advertenties of voorkeuren.",
    sections: [
      [
        "Wat cookies en vergelijkbare technieken doen",
        "Cookies zijn kleine gegevensbestanden die een website via je browser kan bewaren. Ook andere technieken, zoals localStorage, pixels en apparaatkenmerken, kunnen worden gebruikt om bezoekers te herkennen. De regels gaan daarom niet alleen over bestanden die cookie heten.",
      ],
      [
        "Wat deze versie gebruikt",
        "De navigatie, FAQ, filters en productkeuzes werken in het geheugen van de geopende pagina. Ze bewaren geen keuze in een cookie of browseropslag. Vernieuwen kan een selectie daarom terugzetten. Er zijn geen eigen analytische of marketingcookies ingesteld en er is geen cookie voor toestemming nodig omdat deze site geen keuze over tracking vraagt.",
        "Er zijn geen ingebouwde Google Maps-, YouTube-, sociale-media- of advertentiewidgets. Productafbeeldingen staan op dezelfde website. Gewone links naar fabrikanten laden hun website pas wanneer je die link volgt.",
      ],
      [
        "Technische levering via Cloudflare",
        "Cloudflare levert en beveiligt de website. Daarbij kunnen technische request-, netwerk- en beveiligingsgegevens worden verwerkt, ook zonder dat er een cookie op je apparaat staat. De hosting kan afhankelijk van beveiligingsinstellingen of een beveiligingscontrole technisch noodzakelijke cookies toepassen. Dat is niet hetzelfde als toestemming voor advertenties.",
        "Bij de browsercontrole van de websiteversie voor de lancering zijn geen cookies of browseropslag aangetroffen. Dit is een controle van die versie en die bezoekerssituatie, geen belofte dat de hosting bij elke toekomstige beveiligingscontrole nooit een technisch cookie kan gebruiken. Zie de Privacyverklaring voor gegevensverwerking en Cloudflare voor uitleg over eventuele beveiligingscookies.",
      ],
      [
        "Wat de cookiemelding doet",
        "De cookiemelding informeert je over deze website. Met Sluiten verberg je de melding op de geopende pagina. De site bewaart die keuze niet, waardoor de melding bij een volgende pagina opnieuw kan verschijnen.",
        "Als later toestemmingsplichtige analytics, advertentiepixels of embeds worden toegevoegd, mogen die pas na een geldige keuze worden geladen. Weigeren en later intrekken moeten dan eenvoudig mogelijk zijn. Op dit moment staat zulke optionele tracking niet aan.",
      ],
      [
        "Browserinstellingen en externe links",
        "Via de instellingen van je browser kun je opgeslagen cookies bekijken en verwijderen of opslag blokkeren. De huidige websitekeuzes worden niet blijvend opgeslagen. Een gewone e-mail- of telefoonlink start je eigen app; het beleid van jouw e-mail- of telefoonaanbieder geldt voor die app.",
        "Deze verklaring geldt voor de DE BOUW PRO-website. Bij wijzigingen in de website of hostinginstellingen controleren we opnieuw welke technieken worden gebruikt.",
      ],
      [
        "Vragen en wijzigingen",
        "Heb je vragen over cookies of merk je een onverwacht script of cookie op? Mail hallo@debouwpro.nl en vermeld de pagina en je browser, zonder gevoelige gegevens mee te sturen.",
      ],
    ],
    links: [
      [
        "Cookiebeleid — Autoriteit Persoonsgegevens",
        "https://autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/cookies/cookies-en-uw-organisatie-zorg-voor-een-goed-beleid",
      ],
      [
        "Cloudflare cookies",
        "https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/",
      ],
    ],
  },
];
const privacy = notices[0];
privacy.summary =
  "Hier lees je hoe DE BOUW PRO persoonsgegevens gebruikt en welke rechten je hebt.";
privacy.sections = [
  [
    "Wie is verantwoordelijk?",
    "DE BOUW PRO is de handelsnaam van de eenmanszaak van Andrey Trufanov, Veldzigt 18 J, 3454 PW De Meern, KvK 55345344. Voor vragen over persoonsgegevens of een privacyverzoek: hallo@debouwpro.nl."
  ],
  [
    "Welke gegevens gebruiken we en waarom?",
    "Aanvragen en offertes. We gebruiken je naam, contactgegevens en gegevens over de klus, zoals het werkadres, omschrijving, maten en foto’s die je meestuurt. Hiermee beantwoorden we je vraag en maken we op jouw verzoek een offerte of bereiden we de opdracht voor. Bij contact namens een organisatie gebruiken we zakelijke contactgegevens voor de communicatie en uitvoering; het gerechtvaardigd belang is het behandelen en afstemmen van zakelijke aanvragen.",
    "Uitvoering en service. We gebruiken voor de uitvoering gegevens over afspraken, toegang, werkzaamheden, oplevering, facturering, klachten en herstel. Dat doen we voor de uitvoering van de overeenkomst, voor wettelijke verplichtingen en, waar nodig, voor het gerechtvaardigde belang om afspraken te documenteren, de veiligheid te waarborgen en rechten vast te stellen of te verdedigen.",
    "Projectfoto’s. We maken of ontvangen waar nodig foto’s om werkzaamheden, staat van het pand, oplevering of gebreken vast te leggen. Dat gebeurt voor de uitvoering van de opdracht of voor het onderbouwen van afspraken en herstel. Het feit dat we projectfoto’s voor je dossier gebruiken, geeft ons geen toestemming om herkenbare foto’s voor reclame of het portfolio te publiceren. Als we herkenbare foto’s voor dat doel willen gebruiken, vragen we afzonderlijk toestemming. Je kunt die voor toekomstig gebruik intrekken. Stuur geen identiteitsbewijzen of andere gevoelige gegevens mee als we daar niet om vragen.",
    "Bezoek aan de website. Voor het leveren en beveiligen van de site kan de hostingdienst technische gegevens verwerken, zoals je IP-adres, bezochte URL, tijdstip en informatie over je browser en netwerk. Het gerechtvaardigd belang is dat de site werkt en wordt beschermd tegen misbruik.",
    "Als we gegevens nodig hebben voor een offerte, opdracht of wettelijke verplichting, kan het ontbreken ervan betekenen dat we die stap niet kunnen uitvoeren. We nemen geen besluiten met uitsluitend geautomatiseerde verwerking die rechtsgevolgen of vergelijkbare aanmerkelijke gevolgen voor je hebben."
  ],
  [
    "Hoe werkt het formulier?",
    "Je vult de aanvraag in op je eigen apparaat. Het formulier op deze versie van de site maakt een concept voor je e-mailprogramma of WhatsApp; de site zelf verstuurt en bewaart de invoer niet. Kies je voor WhatsApp, dan geeft je browser de ingevulde tekst door aan WhatsApp om het bericht klaar te zetten. Je kiest vervolgens zelf of je het bericht verstuurt. Wil je dat niet, kies dan e-mail."
  ],
  [
    "Met wie delen we gegevens?",
    "We delen alleen gegevens die relevant zijn voor het doel: met diensten voor hosting, zakelijke e-mail en dossieropslag, boekhouding en facturering; met uitvoerders, leveranciers en planningspartners voor hun deel van de opdracht; en waar nodig met een accountant, verzekeraar, juridisch adviseur of bevoegde instantie. Als je WhatsApp kiest, verwerkt die dienst de gegevens volgens zijn eigen voorwaarden. Bij gegevens die we via een opdrachtgever, bewoner of montagepartner ontvangen, gebruiken we die voor dezelfde hiervoor beschreven werkzaamheden.",
    "Sommige leveranciers kunnen buiten de EER verwerken. Als daarbij sprake is van doorgifte, is daarvoor een geldige grondslag onder hoofdstuk V AVG nodig. Bij ons kun je opvragen welke doorgifte en waarborg voor jouw gegevens van toepassing zijn."
  ],
  [
    "Hoe lang bewaren we gegevens?",
    "Voor aanvragen die geen opdracht worden, tellen afhandeling, een redelijke mogelijkheid tot opvolging en eventuele onderbouwing van een geschil mee bij het bepalen van de bewaartermijn. Voor een uitgevoerd project tellen de uitvoering, oplevering, nazorg en de relevante wettelijke of overeengekomen claimtermijnen mee. Bewijsstukken met een fiscale bewaarplicht bewaren we volgens de wettelijke termijn: doorgaans 7 jaar en voor bepaalde btw-gegevens over onroerende zaken 10 jaar. Die termijn geldt niet automatisch voor alle foto’s, berichten of aanvragen. Technische hostlogs volgen de ingestelde bewaartermijn, rekening houdend met beveiligingsincidenten waarvoor gegevens langer nodig zijn."
  ],
  [
    "Jouw rechten",
    "Je kunt vragen om inzage, correctie, verwijdering, beperking, overdracht of bezwaar maken. Welk recht geldt, hangt af van de situatie en de grondslag. Toestemming kun je altijd intrekken voor toekomstig gebruik; de eerdere verwerking blijft daardoor niet automatisch onrechtmatig. Mail hallo@debouwpro.nl. We reageren in beginsel binnen één maand en laten binnen die termijn weten als een wettelijke verlenging nodig is. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens."
  ]
];
notices[1].slug = "cookies";
export function renderNotice(home, n) {
  const header = home
    .match(/<header\b[\s\S]*?<\/header>/)[0]
    .replaceAll('href="#', 'href="/#');
  const footer = home
    .match(/<footer\b[\s\S]*?<\/footer>/)[0]
    .replaceAll('href="#home"', 'href="/#home"');
  return `<!doctype html><html lang="nl-NL"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#F2F0EC"><title>${n.title} | DE BOUW PRO</title><meta name="description" content="${esc(n.lead)}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/styles.css"><link rel="stylesheet" href="/assets/legal.css"><link rel="stylesheet" href="/assets/brand.css"><script src="/assets/site.js" defer></script></head><body class="legal-page"><a class="skip-link" href="#main">Ga naar inhoud</a>${header}<main id="main"><section class="legal-hero shell"><nav class="legal-breadcrumb" aria-label="Broodkruimel"><a href="/">DE BOUW PRO</a><span aria-hidden="true">/</span><span>${n.title}</span></nav><p class="eyebrow">${n.title} · DE BOUW PRO</p><h1>${n.heading}</h1><p class="legal-lead">${n.lead}</p><div class="legal-status"><p>${esc(n.summary)}</p></div><p class="legal-meta">DE BOUW PRO · KvK ${company.kvk}<br>${esc(company.address)} · <a href="mailto:${company.email}">${company.email}</a></p></section><div class="shell legal-layout"><aside class="legal-index"><nav aria-label="Inhoud ${n.title.toLowerCase()}"><h2>Inhoud</h2><ol>${n.sections.map(([t], i) => `<li><a href="#onderdeel-${i + 1}">${esc(t)}</a></li>`).join("")}</ol></nav></aside><div class="legal-content">${n.sections.map(([t, ...ps], i) => `<section class="legal-article" id="onderdeel-${i + 1}"><h2><span>${String(i + 1).padStart(2, "0")}</span>${esc(t)}</h2>${ps.map((p) => `<p${/^(CONTROLEPUNT|FEITENCHECK)/.test(p) ? ' class="legal-review-note"' : ""}>${esc(p)}</p>`).join("")}</section>`).join("")}<section class="legal-article" id="contact"><h2>Meer informatie</h2><ul class="privacy-sources">${n.links.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)}<span class="sr-only"> (opent in een nieuw tabblad)</span></a></li>`).join("")}</ul><p><a href="/${n.slug === "privacy" ? "cookies" : "privacy"}">Lees ook de ${n.slug === "privacy" ? "Cookieverklaring" : "Privacyverklaring"}</a></p><a class="text-link" href="mailto:${company.email}?subject=Privacyvraag">Stel een privacyvraag <span aria-hidden="true">→</span></a></section></div></div></main>${footer}</body></html>`;
}
