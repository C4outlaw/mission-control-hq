import crypto from 'crypto';
import videoPacks from './video-packs.json' with { type: 'json' };

// One entry per prompt-pack product. Buyers browse the carousel and choose the
// system or artist they care about, so every entry carries its own cover and file.
export const PACKS = [
  {
    id: 'prompt-guide',
    subject: 'The Prompt Guide',
    name: 'The Prompt Guide — the pack behind every Lost Jamaican film',
    tagline: 'The prompts we build with',
    cover: '/prompts/covers/prompt-guide-academy-v3.jpg',
    file: 'LOST-JAMAICAN-SUBSCRIBER-BUNDLE.zip',
    metric: '10 prompts + the portrait prompt',
    blurb:
      'The working pack behind every Lost Jamaican film: ten copy-and-paste prompts for research, scripting, casting, shots and quality control, the photoreal portrait prompt that makes people look photographed rather than generated, and the full breakdown of how the videos get built.',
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
    tagline: 'Research. Hook. Escalate. Pay Off.',
    cover: '/prompts/covers/story-gravity-academy-v3.jpg',
    file: 'THE-STORY-GRAVITY-BLUEPRINT-CUSTOMER-PACKAGE-V1.zip',
    metric: '16 prompts',
    blurb:
      'MyrieHQ’s complete research-and-retention system for turning verified facts into artist documentaries, biographies, cultural profiles and serialized stories people want to finish.',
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
    tagline: 'Queen of Dancehall',
    cover: '/prompts/covers/spice-academy-v3.jpg',
    file: 'SPICE-PROMPT-PACK.pdf',
    shots: 48,
    blurb:
      'The full production system behind the Spice documentary short: research discipline, character continuity, narration timing, the shot-per-phrase grid, model settings and QC gates.',
  },
  {
    id: 'ninjaman',
    subject: 'Ninjaman',
    name: 'Ninjaman — Prompt Pack',
    tagline: 'Don Gorgon',
    cover: '/prompts/covers/ninjaman-academy-v3.jpg',
    file: 'NINJAMAN-PROMPT-PACK.pdf',
    shots: 30,
    blurb:
      'Every prompt, model setting and quality gate behind the Ninjaman episode — including how to build a character card that actually holds a likeness across thirty shots.',
  },
  {
    id: 'baby-videos',
    subject: 'Baby Videos',
    name: 'Baby Videos — Prompt Pack',
    tagline: 'The whole toddler-comedy system',
    cover: '/prompts/covers/baby-videos-academy-v3.jpg',
    file: 'BABY-VIDEOS-PROMPT-PACK.pdf',
    shots: 4,
    blurb:
      'The complete system behind the toddler comedy shorts: the four-shot structure measured from a 19.4M-view competitor, the locked character card that keeps the same baby across every episode, native in-model dialogue with real lip sync, and the lossless audio chain that fixes the artifacting nobody else tells you about. Runs entirely on your own GPU.',
  },
  {
    id: 'squash-video-build',
    subject: 'Squash Video Build',
    name: 'Squash Video Build — Prompt Pack',
    tagline: 'The exact cinematic system behind the Squash film',
    cover: '/prompts/covers/squash-video-build-academy-v3.jpg',
    file: 'SQUASH-VIDEO-BUILD.pdf',
    metric: '8 modules',
    blurb:
      'The complete production system behind The Lost Jamaican’s Squash film: the 34-phrase script architecture, the lens-spec shot direction method, the Interstellar grade recipe, the locked narrator voice settings, the assembly and loudness specs, and the trademark thumbnail layout — every prompt copy-paste ready.',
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
    name: 'Machine-Readable Kit',
    price: 900,
    blurb:
      'Every prompt as JSON and Markdown plus the scene-pack schema, so you can paste it straight into your own model instead of retyping from the PDF.',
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
