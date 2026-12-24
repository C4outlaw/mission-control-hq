import crypto from 'crypto';
import videoPacks from './video-packs.json' with { type: 'json' };

// One entry per prompt-pack product. Buyers browse the carousel and choose the
// system or artist they care about, so every entry carries its own cover and file.
export const PACKS = [
  {
    id: 'prompt-guide',
    subject: 'The Prompt Guide',
    name: 'The Prompt Guide — Starter Collection',
    tagline: 'From a research question to a shot list',
    practice: 'PROMPT-GUIDE-PRACTICE.md',
    cover: '/prompts/covers/prompt-guide-academy-v3.jpg',
    file: 'LOST-JAMAICAN-SUBSCRIBER-BUNDLE.zip',
    metric: '10 prompts + the portrait prompt',
    blurb: 'Three PDF guides and one portrait example. Start with a text assistant. Use a separate image generator to try the portrait prompt. This collection includes material also distributed to subscribers.',
    includes: [
      'The Starter Prompt Pack — ten prompts covering research, scripting, casting, shots and QC',
      'The Photoreal Portrait Prompt — the master prompt with the reasoning behind every clause',
      'How We Build These Videos — the complete production system behind the episodes',
      'An example image produced by the portrait prompt',
    ],
  },
  {
    id: 'story-gravity',
    subject: 'Story Gravity',
    name: 'The Story Gravity Blueprint — Lost Jamaican Artist Edition',
    tagline: 'Turn verified sources into a story',
    practice: 'STORY-GRAVITY-PRACTICE.md',
    commercialIncluded: true,
    cover: '/prompts/covers/story-gravity-academy-v3.jpg',
    file: 'THE-STORY-GRAVITY-BLUEPRINT-CUSTOMER-PACKAGE-V1.zip',
    metric: '16 prompts',
    blurb: 'A 42-page PDF, a Markdown prompt library and a quick-start text file. Bring source notes and a text assistant. Use the claim ledger before you draft a hook.',
    includes: [
      'The 42-page Story Gravity Blueprint playbook and blank worksheets',
      'Sixteen copy-and-paste prompts for research, hooks, scripting and quality control',
      'The beat-level retention matrix that gives every 2.5–3.5 seconds a job',
      'Single-video and two-part serial builders plus the dead-middle repair system',
      'Narration direction, Visual Gravity handoff and analytics learning loop',
    ],
  },
  {
    id: 'spice',
    subject: 'Spice',
    name: 'Spice — Prompt Pack',
    tagline: 'Direct a documentary one shot at a time',
    practice: 'SPICE-PRACTICE.md',
    commercialIncluded: true,
    cover: '/prompts/covers/spice-academy-v3.jpg',
    file: 'SPICE-PROMPT-PACK.pdf',
    shots: 48,
    blurb: 'An eight-page PDF with 48 timed scene templates, character and location notes, a shared style prompt and delivery checks. Supply your own cleared references and fill the bracketed details before generating scenes.',
  },
  {
    id: 'ninjaman',
    subject: 'Ninjaman',
    name: 'Ninjaman — Prompt Pack',
    tagline: 'Keep a character consistent across cuts',
    practice: 'NINJAMAN-PRACTICE.md',
    commercialIncluded: true,
    cover: '/prompts/covers/ninjaman-academy-v3.jpg',
    file: 'NINJAMAN-PROMPT-PACK.pdf',
    shots: 30,
    blurb: 'A six-page PDF with 30 timed scene prompts, reference guidance, production settings and a review checklist. Bring a cleared reference image and an image tool that accepts it. Review each shot for changes in likeness.',
  },
  {
    id: 'baby-videos',
    subject: 'Baby Videos',
    name: 'Baby Videos — Prompt Pack',
    tagline: 'Tell a silent joke in four shots',
    practice: 'BABY-VIDEOS-PRACTICE.md',
    cover: '/prompts/covers/baby-videos-academy-v3.jpg',
    file: 'BABY-VIDEOS-PROMPT-PACK.pdf',
    shots: 4,
    blurb: 'A five-page PDF with a four-beat timing guide, a fictional character card, dialogue examples and audio checks. Try the silent storyboard first. The original production notes assume local GPU tools with native dialogue support.',
  },
  {
    id: 'squash-video-build',
    subject: 'Squash Video Build',
    name: 'Squash Video Build — Prompt Pack',
    tagline: 'Plan a documentary around 34 phrases',
    practice: 'SQUASH-VIDEO-BUILD-PRACTICE.md',
    cover: '/prompts/covers/squash-video-build-academy-v3.jpg',
    file: 'SQUASH-VIDEO-BUILD.pdf',
    metric: '8 modules',
    blurb: 'An eight-page PDF with a 34-phrase script framework, research and scene templates, narration settings and editing checks. Bring verified notes and your own voice or a licensed one. The case study describes the method and includes no finished film or voice model.',
  },
  ...videoPacks,
];

export const packById = (id) => PACKS.find((p) => p.id === id);

// Pay-what-you-want with a hard floor enforced by the server.
export const BASE = {
  minAmount: 499,
  defaultAmount: 499,
};

export const ADDONS = [
  {
    id: 'kit',
    name: 'Spice scene files',
    price: 900,
    blurb:
      'The 48 Spice shots in JSON and Markdown for creators who want structured data. Same scene content as the Spice pack.',
    file: 'MACHINE-READABLE-KIT.zip',
  },
  {
    id: 'toolkit',
    name: 'Production Toolkit (scripts)',
    price: 1900,
    blurb:
      'The working scripts: the motion-job builder with the divisible-by-32 guard, the assembler that cuts to the measured narration grid, and the QC gate script.',
    file: 'PRODUCTION-TOOLKIT.zip',
  },
  {
    id: 'allaccess',
    name: 'Every Future Pack — 12 months',
    price: 2900,
    blurb:
      'One-time payment, not a subscription. Every new artist pack we release lands in your inbox for the next 12 months. No auto-renew.',
    file: null,
  },
  {
    id: 'commercial',
    name: 'Commercial License',
    price: 2500,
    blurb:
      'The base pack is licensed for your own channels. This extends it to paid client work and work-for-hire.',
    file: null,
  },
];

// Keep past orders resolvable even when an extra is no longer sold.
export function availableExtras(pack) {
  return ADDONS.filter(a => {
    if (a.id === 'allaccess') return false;
    if (a.id === 'kit') return pack.id === 'spice';
    if (a.id === 'commercial') return !pack.commercialIncluded;
    return true;
  });
}

export const byId = (id) => ADDONS.find((a) => a.id === id);

// Fail closed: with the source public, an empty fallback key would let anyone
// forge download grants. No secret configured means no grants sign or verify.
const secret = () => {
  const s = process.env.PROMPT_PACK_SECRET;
  if (!s) throw new Error('PROMPT_PACK_SECRET is not configured');
  return s;
};

// Stateless fulfilment: the entitlement travels in an HMAC-signed token, so a
// download link cannot be forged and expires on its own. No database required.
export function signGrant(payload, ttlHours = 72) {
  const body = { ...payload, exp: Date.now() + ttlHours * 3600 * 1000 };
  const raw = Buffer.from(JSON.stringify(body)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret()).update(raw).digest('base64url');
  return `${raw}.${sig}`;
}

export function verifyGrant(token) {
  if (!token || !token.includes('.')) return null;
  let key;
  try {
    key = secret();
  } catch {
    return null; // unconfigured secret can never validate a grant
  }
  const [raw, sig] = token.split('.');
  const expect = crypto.createHmac('sha256', key).update(raw).digest('base64url');
  if (sig.length !== expect.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
  const body = JSON.parse(Buffer.from(raw, 'base64url').toString('utf8'));
  if (!body.exp || Date.now() > body.exp) return null;
  return body;
}
