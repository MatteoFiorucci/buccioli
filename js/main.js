/* ==========================================================================
   BUCCIOLI — Collezione, taglie, guardaroba, filato, filiera,
   consulenza privata
   ========================================================================== */

/* Indirizzo a cui inviare le richieste di consulenza (es. un endpoint Formspree).
   Lasciato vuoto, il modulo mostra la conferma senza inviare nulla. */
const FORM_ENDPOINT = '';

/* ---------------------------------------------------------------------------
   Catalogo. Per sostituire le tavole con le fotografie reali, compilare
   `foto` con cinque percorsi per colore, nell'ordine delle viste:
   indossato, scollo e spalla, macro della trama, movimento, bordo e costina.
     foto: { bianco: ['assets/foto/girocollo/bianco-1.jpg', … 5 file] }
--------------------------------------------------------------------------- */
const COLLECTION = [
  {
    id: 'girocollo', name: 'Il Girocollo Classico', for: 'Unisex', chart: 'unisex',
    price: 1250, colors: ['bianco', 'beige'],
    composition: '70% Angora Umbra / 30% Lana Merino Extrafine (15,8 micron, 2-ply)',
    desc: 'Vestibilità regolare senza tempo, presentata su manichino invisibile. Costine doppie su collo e polsi, rimaglio a mano. Privo di qualsiasi stampa o logo esterno.',
    specs: [['Finezza', '12 aghi, maglia rasata'], ['Peso', 'circa 380 g'], ['Bordi', 'Costina doppia a collo e polsi'], ['Confezione', 'Rimaglio a mano']],
    foto: {},
  },
  {
    id: 'vfine', name: 'Scollo a V Fino', for: 'Unisex', chart: 'unisex',
    price: 1180, colors: ['bianco', 'panna', 'marrone'],
    composition: '75% Angora Umbra / 25% Seta di Gelso Italiana',
    desc: 'Finezza 14 leggera e fluida, perfetto anche sottogiacca, con la lucentezza setosa naturale della fibra. Ideale a diretto contatto con la pelle.',
    specs: [['Finezza', '14 aghi, maglia rasata'], ['Peso', 'circa 270 g'], ['Bordi', 'Bordo a V applicato'], ['Confezione', 'Rimaglio a mano']],
    foto: {},
  },
  {
    id: 'vprofondo', name: 'Svasato Scollo a V Profondo', for: 'Donna', chart: 'donna',
    price: 1320, colors: ['bianco', 'panna', 'marrone'],
    composition: '70% Angora Umbra / 30% Lana Merino Extrafine',
    desc: 'Linea femminile leggermente svasata sui fianchi, con scollo a V profondo e caduta morbida. Eleganza essenziale, senza stampe.',
    specs: [['Finezza', '12 aghi, maglia rasata'], ['Peso', 'circa 340 g'], ['Linea', 'Svasatura per calate progressive'], ['Confezione', 'Rimaglio a mano']],
    foto: {},
  },
  {
    id: 'over', name: 'Over Underground', for: 'Unisex', chart: 'unisex',
    fitNote: 'Vestibilità ampia per costruzione: scegliete la vostra taglia abituale.',
    price: 1480, colors: ['bianco', 'beige', 'nero'],
    composition: '60% Angora Umbra / 30% Cashmere / 10% Seta',
    desc: 'Volumi contemporanei leggermente oversize, spalla scesa architettonica e bordo pulito. Stile urbano essenziale, privo di stampe.',
    specs: [['Finezza', '7 aghi, maglia rasata'], ['Peso', 'circa 560 g'], ['Linea', 'Spalla scesa, corpo ampio'], ['Confezione', 'Rimaglio a mano']],
    foto: {},
  },
];

const VIEW_KEYS = ['front', 'detail', 'macro', 'three', 'rib'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

/* Tabelle taglie: misure del corpo in centimetri, nell'ordine XS, S, M, L, XL.
   Valori di riferimento da verificare con il laboratorio prima della pubblicazione. */
const SIZE_CHARTS = {
  unisex: {
    Torace:  ['84–88', '88–94', '94–100', '100–106', '106–112'],
    Vita:    ['70–74', '74–80', '80–86', '86–92', '92–98'],
    Fianchi: ['88–92', '92–98', '98–104', '104–110', '110–116'],
    Manica:  ['60', '61', '62', '63', '64'],
  },
  donna: {
    Torace:  ['80–84', '84–88', '88–92', '92–98', '98–104'],
    Vita:    ['62–66', '66–70', '70–74', '74–80', '80–86'],
    Fianchi: ['88–92', '92–96', '96–100', '100–106', '106–112'],
    Manica:  ['58', '59', '60', '61', '62'],
  },
};
const MEASURE_LABELS = { Torace: 'Torace', Vita: 'Vita', Fianchi: 'Fianchi', Manica: 'Manica' };

/* ---------------------------------------------------------------------------
   Fibre e mischie
--------------------------------------------------------------------------- */
const FIBERS = {
  angora: {
    name: 'Angora Umbra', color: '#EFE9DC',
    origin: 'Coniglio d\'angora, da piccoli allevamenti in Umbria',
    stats: [['Diametro', '11–13 micron'], ['Lunghezza del tiglio', '4–8 cm, selezionata oltre i 5 cm'], ['Struttura', 'Pelo cavo, midollo a celle d\'aria'], ['Superficie', 'Scaglie appena rilevate']],
    text: [
      'È una delle fibre animali più leggere. Al centro di ogni pelo corre un midollo cavo, diviso da sottili setti in una fila di celle d\'aria: è questa struttura a renderla così calda in rapporto al peso, e così luminosa, perché la luce si diffonde al suo interno.',
      'Le scaglie della superficie sono appena accennate e la fibra è quasi priva di ondulazione. Ne derivano la mano scivolosa e l\'alone vaporoso che la rendono inconfondibile, ma anche il suo limite: da sola si lega poco alle fibre vicine, perde pelo e non ha memoria di forma.',
    ],
    role: 'Superficie, calore, alone luminoso.',
  },
  merino: {
    name: 'Lana Merino Extrafine', color: '#C9BC9F',
    origin: 'Pecora merino, da Australia e Nuova Zelanda; filata in Italia',
    stats: [['Diametro', '15,8 micron'], ['Lunghezza del tiglio', '6–8 cm'], ['Struttura', 'Corteccia bilaterale, ondulazione naturale'], ['Igroscopicità', 'Assorbe vapore fino a circa un terzo del proprio peso']],
    text: [
      'Sotto i 16 micron la merino è morbida anche sulla pelle più sensibile. La sua corteccia è formata da due metà con proprietà diverse, che crescono a spirale l\'una attorno all\'altra: è l\'origine dell\'ondulazione naturale, e quindi dell\'elasticità.',
      'Le scaglie, più marcate di quelle dell\'angora, si agganciano alle fibre vicine. Nel filo la merino diventa una trama portante: trattiene il pelo d\'angora e restituisce la forma dopo ogni indosso.',
    ],
    role: 'Struttura, elasticità, memoria di forma.',
  },
  seta: {
    name: 'Seta di Gelso Italiana', color: '#E6DABA',
    origin: 'Bombyx mori, allevato sul gelso in Italia',
    stats: [['Diametro della bava', '10–13 micron'], ['Lunghezza', 'Filamento continuo; in fiocco per la mischia'], ['Struttura', 'Sezione triangolare arrotondata'], ['Tenacità', 'Tra le più alte delle fibre naturali']],
    text: [
      'La sezione quasi triangolare della bava riflette la luce come un prisma: da qui la lucentezza discreta della seta. La fibra è liscia, fresca al tatto e molto resistente a parità di diametro.',
      'Nella mischia bastano piccole quote per rinforzare il filo senza ispessirlo e per dare una caduta più fluida. Non ha l\'elasticità della lana: per questo la impieghiamo in capi leggeri o come fibra di rinforzo, mai da sola.',
    ],
    role: 'Tenacità, lucentezza, caduta fluida.',
  },
  cashmere: {
    name: 'Cashmere', color: '#B7A68A',
    origin: 'Sottovello della capra hircus, dalla Mongolia Interna; filato in Italia',
    stats: [['Diametro', '14–15,5 micron'], ['Lunghezza del tiglio', '3,5–4,5 cm'], ['Struttura', 'Fibra piena, leggera ondulazione'], ['Mano', 'Densa, calda, vellutata']],
    text: [
      'Il cashmere è il sottopelo fine che la capra sviluppa contro il freddo degli altipiani e perde in primavera, raccolto per pettinatura. È poco più spesso dell\'angora, ma pieno e leggermente ondulato.',
      'Dà al filo corpo e volume senza peso. Accanto all\'angora costruisce una mano densa e vellutata: è la fibra che permette a un capo ampio di sostenere la propria forma restando morbido.',
    ],
    role: 'Corpo, volume, morbidezza densa.',
  },
};

const BLENDS = {
  girocollo: {
    parts: [['angora', 70], ['merino', 30]],
    why: [
      'Il 70% di angora è la soglia oltre la quale la fibra domina la mano: effetto nuvola, alone, isolamento termico. Sotto questa quota il capo somiglierebbe a una buona lana, non a un\'angora.',
      'Il 30% di merino da 15,8 micron, ritorta a due capi con l\'angora, è la quota minima per formare una trama portante continua. Sotto il 25% le costine doppie di collo e polsi perdono ritorno elastico; sopra il 35% l\'alone d\'angora si attenua visibilmente.',
    ],
  },
  vfine: {
    parts: [['angora', 75], ['seta', 25]],
    why: [
      'In un capo a finezza 14 il filo è sottile e ogni fibra conta. La seta è così tenace che un quarto basta a dare resistenza all\'abrasione: l\'angora può salire al 75% e il filo restare leggero.',
      'La seta aggiunge una lucentezza naturale e una caduta fluida, adatta a stare sottogiacca, e una superficie liscia gradevole sulla pelle. Poiché non è elastica, la forma dello scollo è affidata al bordo calato e rimagliato a mano.',
    ],
  },
  vprofondo: {
    parts: [['angora', 70], ['merino', 30]],
    why: [
      'Uno scollo profondo e una linea svasata chiedono due cose opposte: una caduta morbida e un disegno che non ceda. Il 70% di angora dà la prima, il 30% di merino extrafine la seconda.',
      'La memoria elastica della merino impedisce allo scollo di aprirsi con l\'uso e mantiene la svasatura dei fianchi nella proporzione disegnata, indosso dopo indosso.',
    ],
  },
  over: {
    parts: [['angora', 60], ['cashmere', 30], ['seta', 10]],
    why: [
      'Su un volume ampio e una maglia a finezza 7 la superficie esposta è molto più grande. L\'angora scende al 60%: abbastanza per il calore e la luce, non tanto da appesantire il capo o aumentarne la perdita di pelo.',
      'Il 30% di cashmere dà corpo e una morbidezza densa, quella che permette alla spalla scesa di cadere in modo architettonico senza afflosciarsi. Il 10% di seta tiene compatto il filo e definisce un bordo pulito.',
    ],
  },
};

/* Sezioni trasversali stilizzate delle fibre */
const SECTIONS = {
  angora: '<circle cx="50" cy="50" r="38"/><g class="fill"><rect x="38" y="18" width="24" height="64" rx="10"/></g><path d="M38 30h24M38 42h24M38 54h24M38 66h24" class="thin"/>',
  merino: '<circle cx="50" cy="50" r="30"/><path d="M50 20a30 30 0 0 1 0 60" class="fill"/><circle cx="50" cy="50" r="30" class="dash"/>',
  seta: '<path d="M50 18 C62 18 84 64 78 74 C72 84 28 84 22 74 C16 64 38 18 50 18Z"/><path d="M50 34 C56 34 66 58 64 64 C60 70 40 70 36 64 C34 58 44 34 50 34Z" class="thin"/>',
  cashmere: '<circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="22" class="thin"/>',
};

/* Il percorso del capo, dall'Umbria all'armadio */
const JOURNEY = [
  { name: 'Raccolta etica', place: 'Umbria', text: 'Nella stagione della muta il pelo d\'angora viene pettinato o tosato a mano, senza mai strapparlo, in piccoli allevamenti che visitiamo di persona. Ogni lotto è accompagnato dalla dichiarazione scritta dell\'allevatore.', spec: 'Pettinatura o tosatura · nessuno strappo · lotto registrato' },
  { name: 'Selezione', place: 'Umbria', text: 'Le fibre vengono divise a mano per lunghezza e purezza. Restano soltanto le più lunghe e uniformi, le sole capaci di rimanere nel filo invece di abbandonarlo.', spec: 'Fibre oltre i 5 cm · cernita manuale' },
  { name: 'Lavaggio', place: 'Italia', text: 'Un lavaggio delicato in acqua tiepida, con detergenti biodegradabili, libera la fibra dalle impurità senza aprirne le scaglie né spegnerne la luce.', spec: 'Senza solventi · asciugatura naturale' },
  { name: 'Filatura', place: 'Italia', text: 'L\'angora incontra la sua fibra compagna nella proporzione stabilita per ciascun modello. Due capi vengono ritorti insieme con una torsione leggera, che trattiene la fibra senza irrigidire la mano.', spec: 'Ritorto a due capi · composizione verificata entro ± 3%' },
  { name: 'Tintura', place: 'Italia', text: 'Bianco e panna restano i colori naturali della fibra. Beige, marrone chiaro e nero nascono da tinture in fiocco a basso impatto, prima della filatura, perché il colore sia profondo e uniforme.', spec: 'Tintura in fiocco · conformità REACH' },
  { name: 'Smacchinatura', place: 'Umbria', text: 'Su macchine rettilinee ogni pannello è lavorato già nella sua forma, diminuendo una maglia alla volta. Nulla viene tagliato da un telo.', spec: 'Finezze 7, 12 e 14 · pannelli calati' },
  { name: 'Rimaglio', place: 'Umbria', text: 'Collo, spalle e fianchi sono uniti a mano, maglia su maglia. È il passaggio più lento e il più invisibile: una cucitura che non si vede e non si sente.', spec: 'Punto su punto · sigla dell\'artigiano' },
  { name: 'Finissaggio', place: 'Umbria', text: 'Un ultimo lavaggio, l\'asciugatura in piano, un vapore leggero che apre la fibra. Poi il controllo alla luce del giorno e la numerazione del capo.', spec: 'Controllo capo per capo · capo numerato' },
];

/* ---------------------------------------------------------------------------
   Lingua. La pagina inglese (en/index.html) carica js/i18n-en.js, che
   fornisce i testi in inglese; qui restano quelli italiani.
--------------------------------------------------------------------------- */
const LANG = document.documentElement.lang === 'en' ? 'en' : 'it';
const EN = LANG === 'en' ? window.I18N_EN : null;

const T = {
  sizesCaption: 'Misure del corpo, in centimetri',
  size: 'Taglia',
  sizesNote: "La manica si misura dalla spalla al polso. Tra due taglie, l'atelier vi aiuta a scegliere in consulenza.",
  carousel: 'carosello', gallery: 'Galleria', image: 'immagine', of: 'di',
  prevImage: 'Immagine precedente', nextImage: 'Immagine successiva', pickImage: 'Seleziona immagine', show: 'Mostra',
  blendSheet: 'Scheda tecnica della mischia', vat: 'IVA inclusa', color: 'Colore',
  addToWardrobe: 'Aggiungi al guardaroba', pickSizeFirst: 'Scegliete prima una taglia.',
  added: 'Aggiunto al vostro guardaroba.', already: 'Questo capo è già nel vostro guardaroba.', seeWardrobe: 'Vedere il guardaroba',
  wardrobeEmpty: 'Il vostro guardaroba è ancora vuoto.', discover: 'Scoprire la collezione',
  remove: 'Togliere', removeLabel: (n) => `Togliere ${n} dal guardaroba`,
  total: 'Valore complessivo', continueConsult: 'Proseguire con una consulenza privata',
  wardrobeNote: "Il guardaroba conserva la vostra selezione su questo dispositivo. Ogni capo viene confermato personalmente dall'atelier, insieme a taglia, colore e tempi di consegna.",
  wardrobeMsg: 'Capi nel mio guardaroba:', sizeLower: 'taglia',
  fiberSheet: 'Scheda tecnica della fibra', roleInBlend: 'Ruolo nella mischia', inCollection: 'Nella collezione',
  whyProportion: 'Perché questa proporzione', labelComposition: 'Composizione in etichetta',
  chooseTogether: 'Da scegliere insieme',
  invalid: 'Vi preghiamo di indicare il vostro nome e un indirizzo email o un numero di telefono validi.',
  sending: 'Invio in corso…',
  sendError: 'Non è stato possibile inviare la richiesta. Vi preghiamo di scriverci a atelier@buccioli.it.',
  whereVideo: 'la video-consulenza privata', whereClient: "l'incontro presso di voi", whereAtelier: 'la vostra visita in atelier, in Umbria',
  prepModel: (m) => ` Prepareremo per l'occasione ${m}, con i campioni di filato delle tre mischie.`,
  prepNone: " Prepareremo per l'occasione i campioni di filato delle tre mischie.",
  received: 'Richiesta ricevuta', thanks: (n) => `Grazie, ${n}.`,
  confirmText: (tipo, where, model) => `La vostra richiesta, <em>${tipo}</em>, è stata affidata personalmente all'atelier. Vi contatteremo entro due giorni lavorativi per concordare ${where}, nel momento a voi più comodo.${model}`,
  sign: 'Con i nostri saluti,<br>— Buccioli, Umbria', another: "Inviare un'altra richiesta",
  openMenu: 'Apri il menu', closeMenu: 'Chiudi il menu',
  eur: (n) => '€ ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'),
};

if (EN) {
  Object.assign(T, EN.ui);
  COLLECTION.forEach((m) => Object.assign(m, EN.collection[m.id]));
  Object.entries(EN.fibers).forEach(([k, f]) => Object.assign(FIBERS[k], f));
  Object.entries(EN.blends).forEach(([k, why]) => { BLENDS[k].why = why; });
  EN.journey.forEach((st, i) => Object.assign(JOURNEY[i], st));
  Object.assign(MEASURE_LABELS, EN.measures);
}

/* ---------------------------------------------------------------------------
   Utilità
--------------------------------------------------------------------------- */
const eur = (n) => T.eur(n);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = (id) => COLLECTION.find((m) => m.id === id);
const colorName = (c) => Plates.COLORS[c].name;
const pad = (n, l = 2) => String(n).padStart(l, '0');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
const scrollToEl = (el) => el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
const ARROW_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>';
const ARROW_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg>';

function imagesFor(model, color) {
  const photos = model.foto && model.foto[color];
  return VIEW_KEYS.map((v, i) => ({
    src: photos && photos[i] ? photos[i] : Plates.url(model.id, color, v),
    label: Plates.VIEWS[v].label,
  }));
}

function sizeTable(m) {
  const chart = SIZE_CHARTS[m.chart];
  const keys = Object.keys(chart);
  return `
    <div class="sizes">
      <table class="sizes__table">
        <caption>${T.sizesCaption}</caption>
        <thead><tr><th scope="col">${T.size}</th>${keys.map((k) => `<th scope="col">${MEASURE_LABELS[k]}</th>`).join('')}</tr></thead>
        <tbody>
          ${SIZES.map((sz, i) => `<tr data-size="${sz}"><th scope="row">${sz}</th>${keys.map((k) => `<td>${chart[k][i]}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
      <p class="sizes__note">${m.fitNote ? m.fitNote + ' ' : ''}${T.sizesNote}</p>
    </div>`;
}

function blendBar(parts, cls = '') {
  return `<div class="mixbar ${cls}">${parts.map(([f, p]) =>
    `<i style="flex:${p};background:${FIBERS[f].color}" title="${p}% ${FIBERS[f].name}"></i>`).join('')}</div>`;
}

function radioKeys(group, items, pick) {
  group.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const i = Math.max(0, items.findIndex((s) => s.getAttribute('aria-checked') === 'true' || s.getAttribute('aria-selected') === 'true'));
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = items[(i + dir + items.length) % items.length];
    next.focus(); pick(next);
  });
}

/* ---------------------------------------------------------------------------
   Galleria
--------------------------------------------------------------------------- */
class Gallery {
  constructor(root, model) {
    this.root = root;
    this.model = model;
    this.index = 0;
    this.color = model.colors[0];
    this.render();
    this.bind();
  }

  render() {
    const m = this.model;
    const imgs = imagesFor(m, this.color);
    const cname = colorName(this.color);
    this.root.innerHTML = `
      <div class="gallery__stage" tabindex="0" role="region" aria-roledescription="${T.carousel}" aria-label="${T.gallery} ${m.name}">
        <div class="gallery__track">
          ${imgs.map((im, i) => `
            <div class="gallery__slide${i === 0 ? ' is-current' : ''}" role="group" aria-roledescription="${T.image}" aria-label="${i + 1} ${T.of} ${imgs.length}">
              <img src="${im.src}" alt="${m.name}, ${cname}: ${im.label.toLowerCase()}" ${i ? 'loading="lazy"' : ''} draggable="false">
            </div>`).join('')}
        </div>
        <button class="gallery__arrow gallery__arrow--prev" aria-label="${T.prevImage}">${ARROW_L}</button>
        <button class="gallery__arrow gallery__arrow--next" aria-label="${T.nextImage}">${ARROW_R}</button>
        <span class="gallery__caption">${imgs[0].label}</span>
        <span class="gallery__count">1 / ${imgs.length}</span>
      </div>
      <div class="gallery__dots" role="tablist" aria-label="${T.pickImage}">
        ${imgs.map((im, i) => `<button role="tab" aria-label="${im.label}" aria-selected="${i === 0}" class="${i === 0 ? 'is-active' : ''}"></button>`).join('')}
      </div>
      <div class="gallery__thumbs">
        ${imgs.map((im, i) => `<button aria-label="${T.show}: ${im.label}" class="${i === 0 ? 'is-active' : ''}"><img src="${im.src}" alt="" loading="lazy"></button>`).join('')}
      </div>`;
    this.track = $('.gallery__track', this.root);
    this.stage = $('.gallery__stage', this.root);
    this.slides = $$('.gallery__slide', this.root);
    this.dots = $$('.gallery__dots button', this.root);
    this.thumbs = $$('.gallery__thumbs button', this.root);
    this.caption = $('.gallery__caption', this.root);
    this.count = $('.gallery__count', this.root);
    this.labels = imgs.map((i) => i.label);
  }

  bind() {
    this.root.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('gallery__arrow--prev')) this.go(this.index - 1);
      else if (b.classList.contains('gallery__arrow--next')) this.go(this.index + 1);
      else if (this.dots.includes(b)) this.go(this.dots.indexOf(b));
      else if (this.thumbs.includes(b)) this.go(this.thumbs.indexOf(b));
    });
    this.root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(this.index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); this.go(this.index + 1); }
    });

    let x0 = null, dx = 0, w = 1;
    this.root.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.gallery__stage') || e.target.closest('button')) return;
      x0 = e.clientX; dx = 0; w = this.stage.offsetWidth;
      this.track.style.transition = 'none';
    });
    window.addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      dx = e.clientX - x0;
      this.track.style.transform = `translateX(calc(${-this.index * 100}% + ${dx}px))`;
    });
    const end = () => {
      if (x0 === null) return;
      this.track.style.transition = '';
      x0 = null;
      if (Math.abs(dx) > w * 0.15) this.go(this.index + (dx < 0 ? 1 : -1));
      else this.go(this.index);
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  go(i) {
    const n = this.slides.length;
    this.index = (i + n) % n;
    this.track.style.transform = `translateX(${-this.index * 100}%)`;
    this.slides.forEach((s, k) => s.classList.toggle('is-current', k === this.index));
    this.dots.forEach((d, k) => { d.classList.toggle('is-active', k === this.index); d.setAttribute('aria-selected', k === this.index); });
    this.thumbs.forEach((t, k) => t.classList.toggle('is-active', k === this.index));
    this.caption.textContent = this.labels[this.index];
    this.count.textContent = `${this.index + 1} / ${n}`;
  }

  setColor(color) {
    if (color === this.color) return;
    this.color = color;
    const imgs = imagesFor(this.model, color);
    this.root.classList.add('is-swapping');
    setTimeout(() => {
      $$('.gallery__slide img', this.root).forEach((img, i) => {
        img.src = imgs[i].src;
        img.alt = `${this.model.name}, ${colorName(color)}: ${imgs[i].label.toLowerCase()}`;
      });
      $$('.gallery__thumbs img', this.root).forEach((img, i) => { img.src = imgs[i].src; });
      requestAnimationFrame(() => this.root.classList.remove('is-swapping'));
    }, reduceMotion ? 0 : 650);
  }
}

/* ---------------------------------------------------------------------------
   Catalogo: colore, taglia, guardaroba
--------------------------------------------------------------------------- */
function renderCatalog() {
  $('#catalogo').innerHTML = COLLECTION.map((m) => `
    <article class="model" id="m-${m.id}">
      <div class="gallery" data-model="${m.id}"></div>
      <div class="model__info reveal">
        <span class="model__for">${m.for}</span>
        <h3 class="model__name">${m.name}</h3>
        <p class="model__desc">${m.desc}</p>

        <button class="model__blend" data-open-blend="${m.id}" aria-label="${T.blendSheet}: ${m.composition}">
          ${blendBar(BLENDS[m.id].parts)}
          <span>${m.composition}</span>
        </button>

        <p class="model__price">${eur(m.price)}<small>${T.vat}</small></p>

        <div class="swatches">
          <p class="swatches__label">${T.color} <strong data-color-name>${colorName(m.colors[0])}</strong></p>
          <div class="swatches__list" role="radiogroup" aria-label="${T.color} — ${m.name}">
            ${m.colors.map((c, i) => `
              <button class="swatch" role="radio" aria-checked="${i === 0}" aria-label="${colorName(c)}" data-color="${c}" title="${colorName(c)}">
                <span style="background:${Plates.COLORS[c].base}"></span>
              </button>`).join('')}
          </div>
        </div>

        <div class="fit">
          <p class="fit__title">${T.size}</p>
          <div class="fit__row" role="radiogroup" aria-label="${T.size} — ${m.name}">
            ${SIZES.map((s) => `<button class="size" role="radio" aria-checked="false" data-size="${s}">${s}</button>`).join('')}
          </div>
          ${sizeTable(m)}
        </div>

        <div class="model__cta">
          <button class="btn btn--solid" data-add="${m.id}">${T.addToWardrobe}</button>
          <p class="model__msg" role="status"></p>
        </div>

        <dl class="model__specs">
          ${m.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
      </div>
    </article>`).join('');

  COLLECTION.forEach((m) => {
    const article = $(`#m-${m.id}`);
    const gallery = new Gallery($('.gallery', article), m);
    const label = $('[data-color-name]', article);
    const msg = $('.model__msg', article);
    article.dataset.color = m.colors[0];

    // Colore
    const swatches = $$('.swatch', article);
    const pickColor = (sw) => {
      swatches.forEach((s) => s.setAttribute('aria-checked', s === sw));
      label.textContent = colorName(sw.dataset.color);
      gallery.setColor(sw.dataset.color);
      article.dataset.color = sw.dataset.color;
    };
    swatches.forEach((sw) => sw.addEventListener('click', () => pickColor(sw)));
    radioKeys($('.swatches__list', article), swatches, pickColor);

    // Taglia: evidenzia la riga corrispondente nella tabella delle misure
    const sizes = $$('.size', article);
    const rows = $$('.sizes__table tbody tr', article);
    const pickSize = (b) => {
      sizes.forEach((x) => x.setAttribute('aria-checked', x === b));
      rows.forEach((r) => r.classList.toggle('is-current', r.dataset.size === b.dataset.size));
      article.dataset.size = b.dataset.size;
      msg.textContent = '';
    };
    sizes.forEach((b) => b.addEventListener('click', () => pickSize(b)));
    radioKeys($('.fit__row', article), sizes, pickSize);

    // Aggiungi al guardaroba
    $('[data-add]', article).addEventListener('click', () => {
      const size = article.dataset.size;
      if (!size) {
        msg.textContent = T.pickSizeFirst;
        msg.classList.add('is-hint');
        return;
      }
      const added = Wardrobe.add({ model: m.id, color: article.dataset.color, size });
      msg.classList.remove('is-hint');
      msg.innerHTML = added
        ? `${T.added} <button class="link-inline" data-open-wardrobe>${T.seeWardrobe}</button>`
        : `${T.already} <button class="link-inline" data-open-wardrobe>${T.seeWardrobe}</button>`;
    });
  });

  // Apertura della scheda mischia
  $$('[data-open-blend]').forEach((b) => b.addEventListener('click', () => {
    showPanel('blend', b.dataset.openBlend);
    scrollToEl($('#ingegneria'));
  }));
}

/* ---------------------------------------------------------------------------
   Guardaroba
--------------------------------------------------------------------------- */
const Wardrobe = (() => {
  const KEY = 'buccioli-guardaroba';
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch { items = []; }
  items = items.filter((it) => byId(it.model) && SIZES.includes(it.size));

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* non disponibile */ } };
  const keyOf = (it) => `${it.model}|${it.color}|${it.size}`;

  function add(it) {
    if (items.some((x) => keyOf(x) === keyOf(it))) return false;
    items.push(it); save(); render(); bump();
    return true;
  }
  function remove(k) { items = items.filter((x) => keyOf(x) !== k); save(); render(); }

  function bump() {
    const c = $('#wardrobeCount');
    c.classList.remove('is-bump'); void c.offsetWidth; c.classList.add('is-bump');
  }

  function render() {
    $('#wardrobeCount').textContent = items.length;
    $('#wardrobeBtn').classList.toggle('has-items', items.length > 0);
    const list = $('#wardrobeList'), foot = $('#wardrobeFoot');
    if (!items.length) {
      list.innerHTML = `<div class="drawer__empty"><svg><use href="#mark-b"/></svg><p>${T.wardrobeEmpty}</p><a href="#collezione" class="link-line" data-close-wardrobe>${T.discover}</a></div>`;
      foot.innerHTML = '';
      return;
    }
    list.innerHTML = items.map((it) => {
      const m = byId(it.model);
      return `
        <article class="witem">
          <img src="${(m.foto[it.color] && m.foto[it.color][0]) || Plates.url(m.id, it.color, 'front')}" alt="">
          <div class="witem__body">
            <h3>${m.name}</h3>
            <p>${colorName(it.color)} · ${T.size} ${it.size}</p>
            <p class="witem__price">${eur(m.price)}</p>
          </div>
          <button class="witem__remove" data-remove="${keyOf(it)}" aria-label="${T.removeLabel(m.name)}">${T.remove}</button>
        </article>`;
    }).join('');
    const total = items.reduce((s, it) => s + byId(it.model).price, 0);
    foot.innerHTML = `
      <p class="drawer__total"><span>${T.total}</span>${eur(total)}</p>
      <button class="btn btn--solid btn--wide" id="wardrobeConsult">${T.continueConsult}</button>
      <p class="drawer__note">${T.wardrobeNote}</p>`;
    $('#wardrobeConsult').addEventListener('click', () => {
      prefillConsult({
        model: `${items[0].model}|${items[0].color}`,
        tipo: 0,
        message: T.wardrobeMsg + '\n' + items.map((it) => {
          const m = byId(it.model);
          return `— ${m.name}, ${colorName(it.color)}, ${T.sizeLower} ${it.size}`;
        }).join('\n'),
      });
      close();
      scrollToEl($('#consulenza'));
    });
  }

  const drawer = () => $('#wardrobe');
  let lastFocus = null;
  function open() {
    lastFocus = document.activeElement;
    $('#drawerVeil').hidden = false;
    requestAnimationFrame(() => {
      document.body.classList.add('drawer-open');
      drawer().setAttribute('aria-hidden', 'false');
      $('#wardrobeBtn').setAttribute('aria-expanded', 'true');
      $('#wardrobeClose').focus();
    });
  }
  function close() {
    document.body.classList.remove('drawer-open');
    drawer().setAttribute('aria-hidden', 'true');
    $('#wardrobeBtn').setAttribute('aria-expanded', 'false');
    setTimeout(() => { $('#drawerVeil').hidden = true; }, reduceMotion ? 0 : 600);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function setup() {
    render();
    $('#wardrobeBtn').addEventListener('click', open);
    $('#wardrobeClose').addEventListener('click', close);
    $('#drawerVeil').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) close(); });
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-wardrobe]')) open();
      if (e.target.closest('[data-close-wardrobe]')) close();
      const r = e.target.closest('[data-remove]');
      if (r) remove(r.dataset.remove);
    });
  }

  return { add, setup };
})();

/* ---------------------------------------------------------------------------
   Esploratore delle fibre
--------------------------------------------------------------------------- */
function renderExplorer() {
  $('#fiberTabs').innerHTML = Object.entries(FIBERS).map(([k, f]) => `
    <button class="xtab" role="tab" data-kind="fiber" data-key="${k}" aria-selected="false">
      <span class="xtab__sw" style="background:${f.color}"></span><span>${f.name}</span>
    </button>`).join('');
  $('#blendTabs').innerHTML = COLLECTION.map((m) => `
    <button class="xtab" role="tab" data-kind="blend" data-key="${m.id}" aria-selected="false">
      ${blendBar(BLENDS[m.id].parts, 'mixbar--mini')}<span>${m.name}</span>
    </button>`).join('');
  $$('.xtab').forEach((t) => t.addEventListener('click', () => showPanel(t.dataset.kind, t.dataset.key)));
  showPanel('fiber', 'angora', true);
}

function showPanel(kind, key, instant = false) {
  $$('.xtab').forEach((t) => t.setAttribute('aria-selected', t.dataset.kind === kind && t.dataset.key === key));
  const panel = $('#explorerPanel');
  const html = kind === 'fiber' ? fiberPanel(key) : blendPanel(key);
  if (instant) { panel.innerHTML = html; return; }
  panel.classList.add('is-swapping');
  setTimeout(() => { panel.innerHTML = html; panel.classList.remove('is-swapping'); }, reduceMotion ? 0 : 380);
}

function fiberPanel(key) {
  const f = FIBERS[key];
  const used = COLLECTION.filter((m) => BLENDS[m.id].parts.some(([k]) => k === key))
    .map((m) => `${m.name} (${BLENDS[m.id].parts.find(([k]) => k === key)[1]}%)`);
  return `
    <div class="xpanel">
      <div class="xpanel__head">
        <svg viewBox="0 0 100 100" class="xsection" aria-hidden="true">${SECTIONS[key]}</svg>
        <div>
          <p class="eyebrow">${T.fiberSheet}</p>
          <h3>${f.name}</h3>
          <p class="xpanel__origin">${f.origin}</p>
        </div>
      </div>
      <dl class="xstats">${f.stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${f.text.map((t) => `<p>${t}</p>`).join('')}
      <p class="xpanel__role"><span>${T.roleInBlend}</span>${f.role}</p>
      <p class="xpanel__used"><span>${T.inCollection}</span>${used.join(' · ')}</p>
    </div>`;
}

function blendPanel(id) {
  const m = byId(id), b = BLENDS[id];
  return `
    <div class="xpanel">
      <p class="eyebrow">${T.blendSheet}</p>
      <h3>${m.name}</h3>
      ${blendBar(b.parts, 'mixbar--large')}
      <ul class="xlegend">${b.parts.map(([k, p]) => `
        <li><span class="xtab__sw" style="background:${FIBERS[k].color}"></span><strong>${p}%</strong> ${FIBERS[k].name}<em>${FIBERS[k].role}</em></li>`).join('')}
      </ul>
      <h4 class="xpanel__why">${T.whyProportion}</h4>
      ${b.why.map((t) => `<p>${t}</p>`).join('')}
      <p class="xpanel__used"><span>${T.labelComposition}</span>${m.composition}</p>
    </div>`;
}

/* ---------------------------------------------------------------------------
   Il percorso: dall'Umbria al vostro armadio
--------------------------------------------------------------------------- */
function setupJourney() {
  const tabs = $('#journeyTabs'), detail = $('#journeyDetail');
  tabs.innerHTML = JOURNEY.map((s, i) => `
    <button class="jstep" role="tab" aria-selected="false" aria-controls="journeyDetail" data-i="${i}">
      <span class="jstep__dot" aria-hidden="true"></span>
      <span class="jstep__place">${s.place}</span>
      <span class="jstep__name">${s.name}</span>
    </button>`).join('');
  const steps = $$('.jstep', tabs);
  const pick = (b) => {
    const s = JOURNEY[+b.dataset.i];
    steps.forEach((x) => x.setAttribute('aria-selected', x === b));
    detail.classList.add('is-swapping');
    setTimeout(() => {
      detail.innerHTML = `
        <p class="journey__place">${s.place}</p>
        <h4>${s.name}</h4>
        <p>${s.text}</p>
        <p class="journey__spec">${s.spec}</p>`;
      detail.classList.remove('is-swapping');
    }, detail.innerHTML ? (reduceMotion ? 0 : 300) : 0);
  };
  steps.forEach((b) => b.addEventListener('click', () => pick(b)));
  radioKeys(tabs, steps, pick);
  pick(steps[0]);
}

/* ---------------------------------------------------------------------------
   Consulenza privata
--------------------------------------------------------------------------- */
function prefillConsult({ model, tipo, message }) {
  const form = $('#consultForm');
  if (form.hidden) { form.hidden = false; $('#consultConfirm').hidden = true; }
  if (model) $('#formModel').value = model;
  if (tipo != null) $$('input[name="tipo"]', form).forEach((r, i) => { r.checked = i === tipo; });
  if (message) $('#formMessage').value = message;
}

function setupConsult() {
  const sel = $('#formModel');
  sel.innerHTML = `<option value="">${T.chooseTogether}</option>` + COLLECTION.map((m) =>
    `<optgroup label="${m.name}">${m.colors.map((c) => `<option value="${m.id}|${c}">${m.name} — ${colorName(c)}</option>`).join('')}</optgroup>`
  ).join('');

  const form = $('#consultForm'), msg = $('#formMsg'), confirm = $('#consultConfirm');
  const luogo = $('#luogoField');
  $$('input[name="modo"]', form).forEach((r) => r.addEventListener('change', () => {
    luogo.classList.toggle('is-hidden', !form.modo[0].checked);
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    ['nome', 'recapito'].forEach((n) => {
      const f = form.elements[n];
      const v = f.value.trim();
      const valid = n === 'nome' ? v.length > 1 : (/\S+@\S+\.\S+/.test(v) || /^[+\d][\d\s().-]{6,}$/.test(v));
      f.closest('.field').classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { msg.textContent = T.invalid; return; }

    const data = Object.fromEntries(new FormData(form));
    if (FORM_ENDPOINT) {
      msg.textContent = T.sending;
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
      } catch {
        msg.textContent = T.sendError;
        return;
      }
    }

    const first = esc(data.nome.trim().split(/\s+/)[0]);
    const video = form.modo[1].checked;
    const where = video ? T.whereVideo : (form.luogo.selectedIndex === 1 ? T.whereClient : T.whereAtelier);
    const modelTxt = data.modello ? T.prepModel(esc(sel.options[sel.selectedIndex].text)) : T.prepNone;

    form.hidden = true;
    confirm.hidden = false;
    confirm.innerHTML = `
      <svg class="confirm__mark"><use href="#mark-b"/></svg>
      <p class="eyebrow">${T.received}</p>
      <h3>${T.thanks(first)}</h3>
      <p>${T.confirmText(esc(data.tipo.toLowerCase()), where, modelTxt)}</p>
      <p class="confirm__sign">${T.sign}</p>
      <button type="button" class="link-line link-line--quiet" id="consultAgain">${T.another}</button>`;
    confirm.focus();
    $('#consultAgain').addEventListener('click', () => {
      form.reset(); luogo.classList.remove('is-hidden');
      confirm.hidden = true; form.hidden = false; msg.textContent = '';
    });
  });
}

/* ---------------------------------------------------------------------------
   Intestazione, menu, rivelazioni
--------------------------------------------------------------------------- */
function setupChrome() {
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger'), nav = $('#nav');
  const toggle = (open) => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? T.closeMenu : T.openMenu);
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });

  $$('[data-lang-switch]').forEach((a) => a.addEventListener('click', () => {
    if (location.hash) a.href = a.getAttribute('href').split('#')[0] + location.hash;
  }));

  const links = $$('.nav a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-visible');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.12}s`;
    io.observe(el);
  });
}

/* ---------------------------------------------------------------------------
   Avvio
--------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  Logo.mount();
  $('#heroPlate').src = COLLECTION[0].foto.bianco?.[0] || Plates.url('girocollo', 'bianco', 'front');
  renderCatalog();
  Wardrobe.setup();
  renderExplorer();
  setupJourney();
  setupConsult();
  setupChrome();
});
