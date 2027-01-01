/* Gedeeld door de startpagina (index.html) en de beheerpagina (beheer.html). */

/* De groepen, in de volgorde waarin ze op de startpagina staan.
   Een app met een andere waarde bij "vak" krijgt vanzelf een eigen groep onderaan. */
const FASEN = [
  { naam: 'Leerpad', letter: 'OVUR', uitleg: 'Deze apps gebruik je van het begin tot het einde van je onderzoek.' },
  { naam: 'Oriënteren', letter: 'O', uitleg: 'Wat wil je te weten komen?' },
  { naam: 'Voorbereiden', letter: 'V', uitleg: 'Welke bronnen en welke methode gebruik je?' },
  { naam: 'Uitvoeren', letter: 'U', uitleg: 'Hoe verzamel en verwerk je je gegevens?' },
  { naam: 'Reflecteren', letter: 'R', uitleg: 'Wat besluit je en wat neem je mee?' }
];

const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const extern = url => /^https?:\/\//i.test(url);

/* Geeft een foutmelding terug, of een lege tekst als de app in orde is. */
function fout(app) {
  const tekst = v => typeof v === 'string' && v.trim();
  if (!app || typeof app !== 'object') return 'Dit item is leeg.';
  if (!tekst(app.titel)) return 'De titel ontbreekt.';
  if (!tekst(app.vak)) return 'De groep ontbreekt.';
  if (!tekst(app.url)) return 'De map of het internetadres ontbreekt.';
  if (extern(app.url)) return /\s/.test(app.url) || !URL.canParse(app.url) ? 'Het internetadres klopt niet.' : '';
  if (app.url.includes('..') || !/^(?:[\w.-]+\/)*[\w.-]+\.html?(?:[?#]\S*)?$/i.test(app.url)) return 'Gebruik in de mapnaam alleen letters zonder accent, cijfers, - en _.';
  return '';
}

/* Groepeert apps per fase: eerst de vaste volgorde, daarna eigen groepen.
   Met ookLeeg = true blijven de vaste fasen zonder apps ook staan. */
function groepeer(apps, ookLeeg = false) {
  const namen = [...FASEN.map(f => f.naam), ...apps.map(a => a.vak)];
  return [...new Set(namen)]
    .map(naam => ({ ...(FASEN.find(f => f.naam === naam) ?? { naam, letter: naam[0].toUpperCase(), uitleg: '' }), apps: apps.filter(a => a.vak === naam) }))
    .filter(g => g.apps.length || ookLeeg);
}

async function leesLijst() {
  const r = await fetch('lesson.json', { cache: 'no-cache' });
  if (!r.ok) throw Error('lesson.json niet gevonden');
  const lijst = await r.json();
  if (!Array.isArray(lijst)) throw Error('lesson.json is geen lijst');
  /* 'Hele traject' is de oude naam van de groep 'Leerpad'. */
  return lijst.map(a => a?.vak === 'Hele traject' ? { ...a, vak: 'Leerpad' } : a);
}
