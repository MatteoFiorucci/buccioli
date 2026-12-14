/* ==========================================================================
   BUCCIOLI — English texts
   Loaded only by en/index.html, after plates.js and before main.js.
   main.js keeps the Italian texts and replaces them with these.
   ========================================================================== */

/* Colour names and view labels of the atelier plates */
Object.assign(Plates.COLORS.bianco, { name: 'White' });
Object.assign(Plates.COLORS.panna, { name: 'Cream' });
Object.assign(Plates.COLORS.beige, { name: 'Beige' });
Object.assign(Plates.COLORS.marrone, { name: 'Light brown' });
Object.assign(Plates.COLORS.nero, { name: 'Black' });
Object.assign(Plates.VIEWS.front, { label: 'Front view' });
Object.assign(Plates.VIEWS.detail, { label: 'Neckline and shoulder' });
Object.assign(Plates.VIEWS.macro, { label: 'The fibre, in macro' });
Object.assign(Plates.VIEWS.three, { label: 'Three-quarter, in movement' });
Object.assign(Plates.VIEWS.rib, { label: 'Ribbed edge and linking' });

window.I18N_EN = {
  ui: {
    sizesCaption: 'Body measurements, in centimetres',
    size: 'Size',
    sizesNote: 'Sleeve length is measured from shoulder to wrist. If you are between two sizes, the atelier will help you choose during your consultation.',
    carousel: 'carousel', gallery: 'Gallery', image: 'image', of: 'of',
    prevImage: 'Previous image', nextImage: 'Next image', pickImage: 'Select image', show: 'Show',
    blendSheet: 'Blend technical sheet', vat: 'VAT included', color: 'Colour',
    addToWardrobe: 'Add to wardrobe', pickSizeFirst: 'Please choose a size first.',
    added: 'Added to your wardrobe.', already: 'This piece is already in your wardrobe.', seeWardrobe: 'View wardrobe',
    wardrobeEmpty: 'Your wardrobe is still empty.', discover: 'Discover the collection',
    remove: 'Remove', removeLabel: (n) => `Remove ${n} from the wardrobe`,
    total: 'Total value', continueConsult: 'Continue with a private consultation',
    wardrobeNote: 'Your wardrobe keeps your selection on this device. Each piece is confirmed personally by the atelier, together with size, colour and delivery time.',
    wardrobeMsg: 'Pieces in my wardrobe:', sizeLower: 'size',
    fiberSheet: 'Fibre technical sheet', roleInBlend: 'Role in the blend', inCollection: 'In the collection',
    whyProportion: 'Why this proportion', labelComposition: 'Composition on the label',
    chooseTogether: 'To be chosen together',
    invalid: 'Please enter your name and a valid email address or telephone number.',
    sending: 'Sending…',
    sendError: 'Your request could not be sent. Please write to us at atelier@buccioli.it.',
    whereVideo: 'your private video consultation', whereClient: 'a meeting at your location', whereAtelier: 'your visit to the atelier in Umbria',
    prepModel: (m) => ` For the occasion we will prepare ${m}, together with yarn samples of all three blends.`,
    prepNone: ' For the occasion we will prepare yarn samples of all three blends.',
    received: 'Request received', thanks: (n) => `Thank you, ${n}.`,
    confirmText: (tipo, where, model) => `Your request, <em>${tipo}</em>, has been entrusted personally to the atelier. We will contact you within two working days to arrange ${where}, at the time that suits you best.${model}`,
    sign: 'With our kind regards,<br>— Buccioli, Umbria', another: 'Send another request',
    openMenu: 'Open the menu', closeMenu: 'Close the menu',
    eur: (n) => '€' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
  },

  measures: { Torace: 'Chest', Vita: 'Waist', Fianchi: 'Hips', Manica: 'Sleeve' },

  collection: {
    girocollo: {
      name: 'The Classic Crewneck', for: 'Unisex',
      composition: '70% Umbrian Angora / 30% Extra-fine Merino Wool (15.8 micron, 2-ply)',
      desc: 'A timeless regular fit, shown on an invisible mannequin. Double rib at neck and cuffs, hand-linked. Free of any print or external logo.',
      specs: [['Gauge', '12-gauge, jersey stitch'], ['Weight', 'approx. 380 g'], ['Edges', 'Double rib at neck and cuffs'], ['Make', 'Hand-linked']],
    },
    vfine: {
      name: 'The Fine V-Neck', for: 'Unisex',
      composition: '75% Umbrian Angora / 25% Italian Mulberry Silk',
      desc: 'A light, fluid 14-gauge knit, perfect under a jacket, with the natural silken lustre of the fibre. Ideal worn directly against the skin.',
      specs: [['Gauge', '14-gauge, jersey stitch'], ['Weight', 'approx. 270 g'], ['Edges', 'Applied V-neck band'], ['Make', 'Hand-linked']],
    },
    vprofondo: {
      name: 'The Flared Deep V-Neck', for: 'Women',
      composition: '70% Umbrian Angora / 30% Extra-fine Merino Wool',
      desc: 'A feminine line, gently flared at the hips, with a deep V-neck and a soft drape. Essential elegance, without prints.',
      specs: [['Gauge', '12-gauge, jersey stitch'], ['Weight', 'approx. 340 g'], ['Line', 'Flare shaped by progressive fashioning'], ['Make', 'Hand-linked']],
    },
    over: {
      name: 'Over Underground', for: 'Unisex',
      fitNote: 'Generous fit by design: choose your usual size.',
      composition: '60% Umbrian Angora / 30% Cashmere / 10% Silk',
      desc: 'Contemporary, slightly oversized volumes, an architectural dropped shoulder and a clean edge. Essential urban style, free of prints.',
      specs: [['Gauge', '7-gauge, jersey stitch'], ['Weight', 'approx. 560 g'], ['Line', 'Dropped shoulder, ample body'], ['Make', 'Hand-linked']],
    },
  },

  fibers: {
    angora: {
      name: 'Umbrian Angora',
      origin: 'Angora rabbit, from small farms in Umbria',
      stats: [['Diameter', '11–13 micron'], ['Staple length', '4–8 cm, selected above 5 cm'], ['Structure', 'Hollow hair, medulla of air cells'], ['Surface', 'Barely raised scales']],
      text: [
        'It is one of the lightest animal fibres. Through the centre of each hair runs a hollow medulla, divided by fine septa into a row of air cells: this structure makes it so warm for its weight, and so luminous, because light diffuses within it.',
        'The surface scales are barely raised and the fibre has almost no crimp. This gives it the slippery hand and the airy halo that make it unmistakable, but also its limit: on its own it binds poorly to neighbouring fibres, sheds and has no shape memory.',
      ],
      role: 'Surface, warmth, luminous halo.',
    },
    merino: {
      name: 'Extra-fine Merino Wool',
      origin: 'Merino sheep, from Australia and New Zealand; spun in Italy',
      stats: [['Diameter', '15.8 micron'], ['Staple length', '6–8 cm'], ['Structure', 'Bilateral cortex, natural crimp'], ['Moisture absorption', 'Absorbs vapour up to about a third of its own weight']],
      text: [
        'Below 16 micron, merino is soft even on the most sensitive skin. Its cortex is made of two halves with different properties, which grow in a spiral around each other: this is the origin of its natural crimp, and therefore of its elasticity.',
        'Its scales, more pronounced than those of angora, hook onto neighbouring fibres. In the yarn, merino becomes a load-bearing structure: it holds the angora hair in place and restores the shape after every wear.',
      ],
      role: 'Structure, elasticity, shape memory.',
    },
    seta: {
      name: 'Italian Mulberry Silk',
      origin: 'Bombyx mori, raised on mulberry in Italy',
      stats: [['Filament diameter', '10–13 micron'], ['Length', 'Continuous filament; staple for the blend'], ['Structure', 'Rounded triangular cross-section'], ['Tenacity', 'Among the highest of natural fibres']],
      text: [
        'The almost triangular cross-section of the filament reflects light like a prism: hence the discreet lustre of silk. The fibre is smooth, cool to the touch and very strong for its diameter.',
        'In a blend, small amounts are enough to strengthen the yarn without thickening it and to give a more fluid drape. It lacks the elasticity of wool: that is why we use it in light pieces or as a reinforcing fibre, never on its own.',
      ],
      role: 'Tenacity, lustre, fluid drape.',
    },
    cashmere: {
      name: 'Cashmere',
      origin: 'Undercoat of the Capra hircus goat, from Inner Mongolia; spun in Italy',
      stats: [['Diameter', '14–15.5 micron'], ['Staple length', '3.5–4.5 cm'], ['Structure', 'Solid fibre, light crimp'], ['Hand', 'Dense, warm, velvety']],
      text: [
        'Cashmere is the fine undercoat the goat grows against the cold of the high plateaus and sheds in spring, gathered by combing. It is only slightly thicker than angora, but solid and gently crimped.',
        'It gives the yarn body and volume without weight. Alongside angora it builds a dense, velvety hand: it is the fibre that allows an ample garment to hold its own shape while remaining soft.',
      ],
      role: 'Body, volume, dense softness.',
    },
  },

  blends: {
    girocollo: [
      '70% angora is the threshold above which the fibre dominates the hand: the cloud effect, the halo, the thermal insulation. Below this share the garment would resemble a good wool, not an angora.',
      '30% merino at 15.8 micron, plied with the angora, is the minimum share needed to form a continuous load-bearing structure. Below 25% the double ribs at neck and cuffs lose their elastic recovery; above 35% the angora halo visibly fades.',
    ],
    vfine: [
      'In a 14-gauge garment the yarn is fine and every fibre counts. Silk is so tenacious that a quarter is enough to give abrasion resistance: angora can rise to 75% and the yarn stays light.',
      'Silk adds a natural lustre and a fluid drape, suited to wearing under a jacket, and a smooth surface pleasant against the skin. Since it is not elastic, the shape of the neckline is entrusted to the fashioned, hand-linked edge.',
    ],
    vprofondo: [
      'A deep neckline and a flared line ask for two opposite things: a soft drape and a silhouette that does not give way. 70% angora provides the first, 30% extra-fine merino the second.',
      'The elastic memory of merino keeps the neckline from opening with wear and holds the flare at the hips in its designed proportion, wear after wear.',
    ],
    over: [
      'On an ample volume knitted at 7-gauge, the exposed surface is much larger. Angora drops to 60%: enough for warmth and light, not so much as to weigh the garment down or increase shedding.',
      '30% cashmere gives body and a dense softness, which lets the dropped shoulder fall architecturally without sagging. 10% silk keeps the yarn compact and defines a clean edge.',
    ],
  },

  journey: [
    { name: 'Ethical harvest', place: 'Umbria', text: 'In the moulting season the angora hair is combed or shorn by hand, never plucked, on small farms that we visit in person. Every lot comes with the breeder\'s written declaration.', spec: 'Combing or shearing · no plucking · registered lot' },
    { name: 'Selection', place: 'Umbria', text: 'The fibres are sorted by hand for length and purity. Only the longest and most even remain, the only ones able to stay in the yarn instead of leaving it.', spec: 'Fibres above 5 cm · hand sorting' },
    { name: 'Washing', place: 'Italy', text: 'A gentle wash in lukewarm water, with biodegradable detergents, frees the fibre of impurities without opening its scales or dulling its light.', spec: 'No solvents · natural drying' },
    { name: 'Spinning', place: 'Italy', text: 'The angora meets its companion fibre in the proportion set for each model. Two plies are twisted together with a light twist, which holds the fibre without stiffening the hand.', spec: 'Two-ply · composition verified within ± 3%' },
    { name: 'Dyeing', place: 'Italy', text: 'White and cream remain the natural colours of the fibre. Beige, light brown and black come from low-impact stock dyeing, before spinning, so that the colour is deep and even.', spec: 'Stock dyeing · REACH compliant' },
    { name: 'Knitting', place: 'Umbria', text: 'On flatbed machines each panel is knitted already in its shape, decreasing one stitch at a time. Nothing is cut from a length of fabric.', spec: 'Gauges 7, 12 and 14 · fully fashioned panels' },
    { name: 'Linking', place: 'Umbria', text: 'Neck, shoulders and sides are joined by hand, stitch by stitch. It is the slowest and most invisible step: a seam that can be neither seen nor felt.', spec: 'Stitch by stitch · artisan\'s initials' },
    { name: 'Finishing', place: 'Umbria', text: 'A final wash, flat drying, a light steam that opens the fibre. Then an inspection in daylight and the numbering of the garment.', spec: 'Piece-by-piece inspection · numbered garment' },
  ],
};
