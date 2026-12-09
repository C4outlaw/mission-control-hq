// One catalogue for the whole shop.
//
// The store grew three separate lists with three card shapes and three
// fulfilment paths stacked down the page. Shoppers do not care which supplier
// prints a shirt; they want one continuous wall of product they can scan top to
// bottom. This normalises every source into a single item shape so the grid can
// render them side by side, and tags each one with the department the tab bar
// filters on.

import { PRODUCTS, PREMIUM_PRODUCTS, KIND } from './store-products';
import { CATALOG30 } from './catalog-30';
import cc from './customcat-map.json';
import { SHOOT } from './store-shoot';

/* Which CustomCat blank each garment prints on. */
const BLANK_FOR = { tee: 'G500', hoodie: 'G185', crew: 'G180', mug: 'MUG11' };
const PREMIUM_BLANK_FOR = { tee: 'BC_HW', hoodie: 'LS_PREM' };

// CustomCat spells sizes out in full; Printify abbreviates. Rank both so a
// size dropdown never reads Small, Medium, 6XL, 4XL.
const SIZE_RANK = [
  'XS', 'S', 'Small', 'M', 'Medium', 'L', 'Large', 'XL', 'X-Large',
  '2XL', 'XX-Large', '3XL', 'XXX-Large', '4XL', '5XL', '6XL', 'One size', '11oz',
];
const bySize = (a, b) => SIZE_RANK.indexOf(a) - SIZE_RANK.indexOf(b);

/* The store carries S, M, L and XL only. Mugs keep their single size.
   Compared lower-case: CustomCat writes "One Size" where this list read
   "One size", which quietly made every mug unsellable. */
const ALLOWED_SIZES = new Set([
  's', 'small', 'm', 'medium', 'l', 'large', 'xl', 'x-large', 'one size', '11oz',
]);
export const isStockedSize = (sz) => ALLOWED_SIZES.has(String(sz).toLowerCase());

/** Colour/size options a CustomCat blank actually stocks, from its SKU table. */
export function blankOptions(blankKey) {
  const blank = cc.blanks?.[blankKey];
  if (!blank) return { colors: [], sizes: [], ok: false };
  const colors = new Set();
  const sizes = new Set();
  for (const [k, v] of Object.entries(blank.variants || {})) {
    if (!v?.catalogSku) continue;
    const [color, size] = k.split('|');
    if (!isStockedSize(size)) continue;
    colors.add(color);
    sizes.add(size);
  }
  // Lead with the colour most people buy rather than whatever the SKU table
  // happened to list first.
  const PREFERRED = ['Black', 'White', 'Navy', 'Sport Grey', 'Natural'];
  const ranked = [...colors].sort((a, b) => {
    const ia = PREFERRED.indexOf(a), ib = PREFERRED.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
  });
  return {
    colors: ranked,
    sizes: [...sizes].sort(bySize),
    ok: colors.size > 0,
    name: blank.name || blankKey,
  };
}

/** A CustomCat item can only be sold if its blank has SKUs and its art is mapped. */
function ccSellable(designKey, blankKey) {
  const entry = cc.designs?.[designKey];
  const file = typeof entry === 'string' ? entry : entry?.file;
  return Boolean(file) && blankOptions(blankKey).ok;
}

// The premium line leads, straight under the masthead: it is the best-looking
// work in the shop and it carries the Jamaican wording, so it is what should
// meet a first-time visitor. The rest of the island line follows, then the
// everyday sellers with their model photography, and souvenirs close the page.
const DEPT = {
  premium: { id: 'premium', label: 'Premium', order: 1 },
  island: { id: 'island', label: 'The Island Line', order: 2 },
  best: { id: 'best', label: 'Best Sellers', order: 3 },
  souvenir: { id: 'souvenir', label: 'Souvenirs', order: 4 },
};

/* Campaign shots generated from the design file itself, so the print on the
   model is the real artwork rather than a paste-up. These lead the card the
   way a model shot leads on any fashion site; the flat mockup follows. */
const UGC = {
  'c30-01': ['/store/ugc/c30-01-1.jpg', '/store/ugc/c30-01-turn.mp4', '/store/ugc/c30-01-2.jpg', '/store/ugc/c30-01-3.jpg'],
  'c30-02': ['/store/ugc/c30-02-1.jpg'],
  'c30-03': ['/store/ugc/c30-03-1.jpg'],
  'c30-04': ['/store/ugc/c30-04-1.jpg'],
  'c30-05': ['/store/ugc/c30-05-1.jpg'],
  'c30-06': ['/store/ugc/c30-06-1.jpg'],
  'c30-07': ['/store/ugc/c30-07-1.jpg'],
  'c30-08': ['/store/ugc/c30-08-1.jpg'],
  'c30-09': ['/store/ugc/c30-09-1.jpg'],
  'c30-10': ['/store/ugc/c30-10-1.jpg'],
  'c30-12': ['/store/ugc/c30-12-1.jpg'],
  'c30-14': ['/store/ugc/c30-14-1.jpg'],
  'c30-16': ['/store/ugc/c30-16-1.jpg'],
  'c30-18': ['/store/ugc/c30-18-1.jpg'],
  'c30-21': ['/store/ugc/c30-21-1.jpg'],
  'c30-22': ['/store/ugc/c30-22-1.jpg'],
  'c30-23': ['/store/ugc/c30-23-1.jpg'],
  'c30-27': ['/store/ugc/c30-27-1.jpg'],
  'c30-28': ['/store/ugc/c30-28-1.jpg'],
  'c30-30': ['/store/ugc/c30-30-1.jpg'],
};

/* ---- source 1: the Everyday 30, printed by CustomCat. ---- */
// Only the Lost Jamaican brand pieces from this line stay in the shop. The rest of
// the Everyday-30 were generic print-on-demand fillers (dad / nurse / dog-mom /
// teacher / coffee), off-brand for a Jamaican house and diluting the catalogue, so
// they were cut 2026-10-16 (Myrie: "strip the generic designs"). The source data and
// art stay on disk; this filter just keeps them out of the grid — reversible by name.
// 2026-12-08: the last four (We Never Lose Varsity, We Never Lose Wordmark, We Never
// Lose Hoodie, 876 Land We Love) came out too. They showed on white and navy at the
// foot of an all-black shop; Myrie: "Leave all the black shirts" and remove the rest.
const EVERYDAY_KEEP = new Set([]);
// No mug exists among the products this CustomCat account can order (checked
// against all 177 of them), so a mug order would be paid for and then refused.
// They stay out of the shop until a mug supplier is wired up.
const everyday = CATALOG30.filter((p) => p.kind !== 'mug' && EVERYDAY_KEEP.has(p.key)).map((p) => {
  const blank = BLANK_FOR[p.kind];
  const opts = blankOptions(blank);
  return {
    id: p.key,
    source: 'customcat',
    dept: p.kind === 'mug' ? 'souvenir' : 'best',
    name: p.title,
    kindName: p.kindName,
    kind: p.kind,
    blurb: p.blurb,
    price: p.price,
    compareAt: null,
    // The lifestyle shot stays the lead - it is real photography and it sells.
    // The studio view and the turntable are what these never had, so they go behind it.
    image: UGC[p.key]?.[0] || p.mockup,
    images: {},
    gallery: [...(SHOOT[p.key]?.extra || []),
              ...(UGC[p.key] ? [...UGC[p.key].slice(1), p.mockup] : [])],
    colors: opts.colors,
    sizes: opts.sizes,
    blank,
    designKey: p.key,
    sellable: ccSellable(p.key, blank),
  };
});

/* ---- source 2: the Jamaican line, printed by Printify. ---- */
const island = PRODUCTS.filter((p) => p.kind !== 'mug').map((p) => ({
  id: p.key,
  source: 'printify',
  dept: p.kind === 'mug' ? 'souvenir' : 'island',
  name: p.name.split(' — ')[0],
  kindName: p.kindName || KIND[p.kind]?.long || p.kind,
  kind: p.kind,
  blurb: p.blurb,
  price: p.price,
  compareAt: p.compareAt,
  image: p.image,
  images: p.images || {},
  gallery: p.gallery || [],
  colors: p.colors || [],
  sizes: [],
  variants: p.variants,
  sellable: Boolean(p.variants?.length),
}));

/* ---- source 3: the premium line, printed by CustomCat on the heavy blanks. ---- */
const premium = PREMIUM_PRODUCTS.map((p) => {
  const blank = PREMIUM_BLANK_FOR[p.kind];
  const opts = blankOptions(blank);
  return {
    id: p.key,
    dept: 'premium',
    name: p.name.replace(/ — .*$/, ''),
    kindName: p.kind === 'hoodie' ? 'Premium Hoodie' : 'Heavyweight Tee',
    kind: p.kind,
    blurb: p.blurb,
    price: p.price,
    compareAt: p.compareAt,
    // A re-shot garment leads with its studio frame and carries the campaign
    // views; anything not yet shot keeps its original mockup.
    image: SHOOT[p.key]?.hero || p.image,
    images: {},
    gallery: SHOOT[p.key]?.extra || [],
    colors: opts.colors,
    sizes: opts.sizes,
    blank,
    designKey: p.key,
    // Sellable only once real print art is mapped for this exact piece, so a
    // piece we cannot fulfil says "coming soon" instead of taking money.
    sellable: ccSellable(p.key, blank),
    source: 'customcat',
  };
});

const stocked = new Set([...island, ...premium, ...everyday].map((i) => i.dept));
export const DEPARTMENTS = Object.values(DEPT)
  .filter((d) => stocked.has(d.id))
  .sort((a, b) => a.order - b.order);

/** Premium first, then the island line, the everyday sellers, and souvenirs. */
export const CATALOGUE = [...island, ...premium, ...everyday].sort(
  (a, b) => DEPT[a.dept].order - DEPT[b.dept].order
);

export const countsByDept = () =>
  CATALOGUE.reduce((m, i) => { m[i.dept] = (m[i.dept] || 0) + 1; return m; }, {});
