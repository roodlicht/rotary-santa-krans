/*
 * ────────────────────────────────────────────────────────────────────────
 *  CENTRALE CONFIGURATIE — pas dit bestand per jaar aan.
 *  Clubinfo, producten, prijzen, besteldeadlines, ophaalmomenten en de
 *  factuurafzender. Bedragen in EUROCENTEN (1700 = € 17,00).
 * ────────────────────────────────────────────────────────────────────────
 */

export const club = {
  naam: 'Rotary Santa Krans',
  jaar: 2026,
  contactEmail: 'support@rotarykerstkrans.nl',
  organisatie: 'Een actie van de vier Rotary clubs van Breda',
  clubs: [
    { naam: 'Rotary Club Breda-Zuid', url: 'https://www.rotary.nl/bredazuid/' },
    { naam: 'Rotary Club Breda-Mark en Aa', url: 'https://www.rotary.nl/bredamarkenaa/', nofollow: true },
    { naam: 'Rotary Club Breda', url: 'https://www.rotary.nl/breda/', nofollow: true },
    { naam: 'Rotary Club Breda-Mastbos', url: 'https://www.rotary.nl/bredamastbos/', nofollow: true },
  ],
};

export const seo = {
  titel: 'Rotary Santa Krans 2026 · Kerstkransen en kerststollen voor het goede doel',
  beschrijving:
    'Bestel een roomboter kerstkrans of ambachtelijke kerststol van de Rotary clubs van Breda. De opbrengst gaat naar Jeugdfonds Sport & Cultuur Breda.',
  ogImage: '/img/krans-close.jpg',
};

/* Het goede doel (punt 2). Feiten van jeugdfondssportencultuur.nl/fondsen/breda/ */
export const goedeDoel = {
  naam: 'Jeugdfonds Sport & Cultuur Breda',
  url: 'https://jeugdfondssportencultuur.nl/fondsen/breda/',
  kop: 'Zodat elk kind in Breda kan sporten en meedoen',
  alineas: [
    'Net als vorig jaar gaat de opbrengst van de Rotary Santa Krans naar het Jeugdfonds Sport & Cultuur Breda.',
    'Voor veel gezinnen is de contributie van een sportclub of het lesgeld voor muziek, dans of theater niet op te brengen. Het Jeugdfonds betaalt die kosten, en soms ook spullen zoals sportkleding of dansschoenen. Het geld gaat rechtstreeks naar de club, dus het komt altijd terecht waar het voor bedoeld is.',
  ],
  // Uitgelicht cijfer (letterlijk van de Breda-pagina van het Jeugdfonds).
  cijfer: '1 op de 9',
  cijferTekst: 'kinderen in Breda groeit op in armoede',
};

/* Wie organiseert het (blok onderaan de homepage). */
export const organisatie = {
  titel: 'De vier Rotary clubs van Breda',
  intro: 'Samen organiseren we de Rotary Santa Krans. De opbrengst gaat naar het Jeugdfonds Sport & Cultuur Breda.',
};

/* Producten. 'donatie' telt als product met vaste stukprijs, zonder afhalen. */
export type Product = {
  id: 'krans' | 'stol' | 'donatie';
  naam: string;
  omschrijving: string;
  prijsCent: number;
  afbeelding?: string; // bestand in /public/img
  contain?: boolean; // afbeelding 'contain' tonen
};

export const producten: Product[] = [
  { id: 'krans', naam: 'Roomboter kerstkrans', omschrijving: 'Met echte amandelspijs, rijk versierd.', prijsCent: 1500, afbeelding: 'krans-los.jpg', contain: true },
  { id: 'stol', naam: 'Ambachtelijke kerststol', omschrijving: 'Met echte amandelspijs en royaal gevuld.', prijsCent: 1500, afbeelding: 'stol-gesneden.jpg' },
  { id: 'donatie', naam: 'Donatie', omschrijving: 'Een gift aan het Jeugdfonds, zonder product.', prijsCent: 1250 },
];

/** Maximaal aantal per product in één bestelling; meer via het contactformulier. */
export const maxAantal = 500;

export const kransId = 'krans';
export const stolId = 'stol';
export const donatieId = 'donatie';

/*
 * Klanttypes bepalen het ophaalmoment én de besteldeadline (punt 1 & 7).
 * Bedrijven en particulieren halen op verschillende dagen af.
 * deadlineIso: laatste besteldatum (daarna alleen nog doneren).
 */
export type Klanttype = 'particulier' | 'zakelijk';
/** Waar een bestelling wordt opgehaald: het moment van een klantgroep, of bij een winkel van De Jong DELI (via een bedrijvenlink). */
export type OphaalType = Klanttype | 'deli-breda' | 'deli-teteringen';

export type Moment = {
  type: OphaalType;
  label: string;
  deadlineIso: string;   // laatste besteltijdstip (daarna alleen nog doneren)
  deadlineTxt: string;   // zo getoond op de site
  ophalenTxt: string;    // volledige afhaaltekst, ook op factuur en in mails
  ophaalKort: string;    // korte dag + datum, voor footer en contactpagina
  ophaalTijd: string;    // tijdvak
  adres: string;         // afhaaladres van dit moment
  ophaalDag: string;     // dagnummer, voor de datumbadge
  ophaalMaand: string;
};

export const momenten: Record<Klanttype, Moment> = {
  // Bestelmoment 2
  particulier: {
    type: 'particulier',
    label: 'Particulieren',
    deadlineIso: '2026-12-17T10:00:00+01:00',
    deadlineTxt: 'donderdag 17 december, 10:00 uur',
    ophalenTxt: 'dinsdag 22 december, 18:00 – 21:00 uur',
    ophaalKort: 'di 22 december',
    ophaalTijd: '18:00 – 21:00 uur',
    adres: 'Petrusstraat 17, 4834 WR Breda',
    ophaalDag: '22',
    ophaalMaand: 'dec',
  },
  // Bestelmoment 1
  zakelijk: {
    type: 'zakelijk',
    label: 'Bedrijven',
    deadlineIso: '2026-12-03T10:00:00+01:00',
    deadlineTxt: 'donderdag 3 december, 10:00 uur',
    ophalenTxt: 'dinsdag 8 december, 18:00 – 21:00 uur',
    ophaalKort: 'di 8 december',
    ophaalTijd: '18:00 – 21:00 uur',
    adres: 'Rietveen 1, 4823 HK Breda',
    ophaalDag: '8',
    ophaalMaand: 'dec',
  },
};

/*
 * Schakelaar voor de hele bestelomgeving. Op false: geen bestellingen en geen
 * donaties meer, de bestelknoppen verdwijnen en /bestellen toont een melding.
 * Lopende betalingen, bedankpagina's, facturen en het beheer blijven werken.
 * Zet hem volgend jaar weer op true.
 */
export const bestellenOpen = false;
/*
 * Afsluiting na de actie. Op true wordt de homepage een bedankpagina en sturen
 * alle andere pagina's door naar de homepage. Alleen het beheer blijft bereikbaar,
 * voor de backup en het wissen van de gegevens. Volgend jaar weer op false.
 */
export const afsluiting = {
  actief: true,
  volgendJaar: 2027,
  // Opgehaald bedrag op de bedankpagina, bv. '€ 12.345'. Leeg = niet tonen.
  opbrengstTxt: '',
};

export const geslotenTekst = 'Bestellen en doneren is gesloten voor dit jaar. Hartelijk dank voor je steun!';

/*
 * Eenmalige bestellinks voor bedrijven na hun deadline, aan te maken in het
 * beheer (/b/<code>). Elke link werkt voor één betaalde bestelling en uiterlijk
 * tot totIso. Zo'n bestelling blijft zakelijk (factuur op bedrijfsnaam) maar
 * haalt af op het moment van de particulieren.
 */
export const bedrijvenLink = {
  totIso: '2026-12-16T23:59:59+01:00',
  totTxt: 'woensdag 16 december',
  ophaalMoment: 'particulier' as Klanttype,
};

/**
 * Ophalen bij De Jong DELI (vinkje bij het aanmaken van een bedrijvenlink).
 * De klant kiest op het bestelformulier zelf de winkel. Het ophaaltijdstip is
 * al met het bedrijf afgesproken. Elke winkel is een eigen groep in het beheer.
 */
const deli = (type: 'deli-breda' | 'deli-teteringen', plaats: string, adres: string): Moment => ({
  type,
  label: `De Jong DELI ${plaats}`,
  deadlineIso: '2026-12-16T23:59:59+01:00',
  deadlineTxt: 'woensdag 16 december',
  ophalenTxt: `bij De Jong DELI ${plaats}`,
  ophaalKort: `De Jong DELI ${plaats}`,
  ophaalTijd: 'zoals afgesproken',
  adres,
  ophaalDag: 'DELI',
  ophaalMaand: plaats.toLowerCase(),
});
export const deliLocaties = {
  'deli-breda': deli('deli-breda', 'Breda', 'Nieuwe Boschstraat 2, 4811 CW Breda'),
  'deli-teteringen': deli('deli-teteringen', 'Teteringen', 'Adriaan Oomenstraat 1a, 4847 DH Teteringen'),
};
export type DeliLocatie = keyof typeof deliLocaties;
/** Ophaalkeuze van een bedrijvenlink: 22 december (standaard) of De Jong DELI, waarbij de klant de winkel kiest. */
export type LinkOphaal = 'particulier' | 'deli';
export const isDeli = (t: string | null | undefined): t is DeliLocatie => !!t && Object.hasOwn(deliLocaties, t);

export const ophaalMomenten: Record<OphaalType, Moment> = { ...momenten, ...deliLocaties };

/* Betaling (punt 3/10). Alleen iDEAL en Wero, geen creditcard. */
export const betaling = {
  // Leeg = Mollie toont alle methodes die in je Mollie-dashboard aan staan
  // (nu iDEAL en Wero). Alleen invullen om de keuze extra te beperken.
  methoden: [] as string[],
  uitleg: 'Je betaalt veilig met iDEAL of Wero via Mollie.',
};

/*
 * Onderwerpen van het contactformulier. Het label komt tussen [haken] vooraan in
 * het onderwerp van de mail aan support@, zodat je per onderwerp kunt filteren
 * of later automatisch kunt beantwoorden. Het id kan in een link: /contact?onderwerp=factuur
 */
export const contactOnderwerpen = [
  { id: 'afhalen', label: 'Afhalen' },
  { id: 'factuur', label: 'Factuur' },
  { id: 'wijzigen', label: 'Bestelling wijzigen' },
  { id: 'betaling', label: 'Betaling' },
  { id: 'zakelijk', label: 'Zakelijke bestelling' },
  { id: 'allergenen', label: 'Allergenen' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'overig', label: 'Overig' },
];

/* Allergenen: korte vermelding bij de producten; specificaties op aanvraag. */
export const allergenen = {
  tekst: 'Onze producten kunnen allergenen bevatten.',
  vraagTekst: 'Vraag de specificaties aan via het contactformulier',
  vraagLink: '/contact?onderwerp=allergenen',
};

/* Afspraken die in de voorwaarden staan. */
export const afspraken = {
  // Wat er gebeurt als een bestelling niet wordt opgehaald.
  nietOpgehaald:
    'Wordt een bestelling niet op het afhaalmoment opgehaald, dan schenken wij de producten aan een lokaal goed doel. Het betaalde bedrag wordt niet terugbetaald; het blijft bestemd voor het goede doel van deze actie.',
  // Annuleren: niet mogelijk, want terugbetalen kost transactiekosten bij Mollie.
  annuleren:
    'Een betaalde bestelling kan niet worden geannuleerd of terugbetaald. Kun je zelf niet op het afhaalmoment komen, dan mag iemand anders je bestelling ophalen met je bestelnummer. Wil je meer bestellen, plaats dan een extra bestelling. Klopt er iets niet aan je gegevens, laat het ons weten via het contactformulier met het onderwerp "Bestelling wijzigen" en je bestelnummer.',
  versie: 'oktober 2026',
};

/*
 * Bezoekersstatistieken via Umami Cloud (geen cookies, dus geen cookiebanner).
 * Leeg websiteId = uit. Alleen actief op de domeinen hieronder.
 */
export const statistiek = {
  umamiScript: 'https://cloud.umami.is/script.js',
  umamiWebsiteId: '195bf406-f5c5-4c44-90c4-feb89b69a0ed',
  domeinen: 'rotarykerstkrans.nl,www.rotarykerstkrans.nl',
};

/* Meldingen aan de organisatie. */
export const meldingen = {
  // Bij elke betaalde bestelling een mail naar het contactadres (support@).
  nieuweBestelling: true,
};

/*
 * Factuurafzender (punt 12). Geen btw (punt 11).
 */
export const factuur = {
  afzenderNaam: 'Stichting Community Service Rotary Club Breda-Zuid',
  afzenderRegels: ['Nieuw Wolfslaarlaan 31', '4854 EA Bavel'],
  kvk: '20096019',
  iban: 'NL94 ABNA 0520 0545 71',
  email: 'support@rotarykerstkrans.nl',
  btwNotitie:
    'Deze actie wordt verzorgd zonder winstoogmerk. Over deze bedragen wordt geen btw in rekening gebracht.',
  nummerPrefix: 'SK-2026',
};

/** Google Maps-route naar een adres. */
export function routeUrl(adres: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adres)}`;
}

/** Hebben beide afhaalmomenten hetzelfde adres? (bepaalt hoe de site het formuleert) */
export const zelfdeAdres = momenten.zakelijk.adres === momenten.particulier.adres;
