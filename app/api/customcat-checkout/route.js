import Stripe from 'stripe';
import { shippingOptions } from '../../../lib/customcat-shipping';

export const runtime = 'nodejs';

// Simplified CustomCat checkout - uses hardcoded prices to avoid Vercel 503 from JSON import
const PRICES = {
  G500: { price: 19.99, name: 'T-Shirt' },
  G185: { price: 31.99, name: 'Hoodie' },
  G180: { price: 29.00, name: 'Crewneck' },
  MUG11: { price: 9.99, name: 'Mug' },
  BC_HW: { price: 31.00, name: 'Premium Heavyweight Tee' },
  LS_PREM: { price: 45.00, name: 'Premium Hoodie' },
};

const DESIGN_NAMES = {
  'c30-08': 'We Never Lose Varsity', 'c30-09': 'We Never Lose Wordmark',
  'c30-10': 'We Never Lose Hoodie', 'c30-24': 'More Money Retro',
  'c30-25': 'More Money Hoodie', 'c30-26': 'More Money Mug',
  'c30-05': 'Dog Hair Is My Glitter', 'c30-22': 'Retired 2026',
  'c30-30': '876 Land We Love', 'c30-02': 'Dad Dictionary',
};

// The premium line's display names, so a buyer's Stripe page and receipt say
// "Wah Gwaan" rather than the internal key. Kept inline for the same reason as
// PRICES above; mirrors PREMIUM_PRODUCTS in lib/store-products.js.
const PREMIUM_NAMES = {
  'premium-wahgwaan-black': 'Wah Gwaan',
  'premium-876-black': '876',
  'premium-tallawah-black': 'Likkle But Tallawah',
  'premium-notperfect-black': 'Not Perfect But Jamaican',
  'premium-xmark-black': 'The Lost Jamaican X',
  'premium-cho-black': 'Cho!',
  'premium-rhaatid-black': 'Rhaatid!',
  'premium-sooncome-black': 'Soon Come',
  'premium-dunkno-black': 'Dun Kno',
  'premium-kissmiteeth-black': 'Kiss Mi Teeth',
  'premium-walkgood-black': 'Walk Good',
  'premium-believe-black': 'Believe Inna Yuhself',
  'premium-neverlose-black': 'We Never Lose',
  'premium-money-black': 'More Money Than Last Year',
  'premium-neverlose-hoodie-black': 'We Never Lose',
  'premium-money-hoodie-black': 'More Money Than Last Year',
};

export async function POST(req) {
  try {
    const sKey = process.env.STRIPE_SECRET_KEY;
    if (!sKey) return Response.json({ error: 'Stripe is not configured' }, { status: 500 });
    const stripe = new Stripe(sKey);

    const { items = [] } = await req.json().catch(() => ({}));
    if (!Array.isArray(items) || !items.length) {
      return Response.json({ error: 'empty-cart' }, { status: 400 });
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL || req.headers.get('origin') || 'https://www.myriehq.com';

    const line_items = [];
    const fulfil = [];
    const parcel = [];
    for (const it of items.slice(0, 20)) {
      const key = String(it.key || '');
      const blankKey = String(it.blank || '');
      const color = String(it.color || '');
      const size = String(it.size || '');
      const qty = Math.max(1, Math.min(10, parseInt(it.qty) || 1));
      
      const priceInfo = PRICES[blankKey];
      if (!priceInfo) continue;
      
      const designName = DESIGN_NAMES[key] || PREMIUM_NAMES[key] || key;
      const productName = `${designName} - ${priceInfo.name}`;
      
      line_items.push({
        price_data: {
          currency: 'usd',
          product_data: { name: `${productName} (${color} / ${size})` },
          unit_amount: Math.round(priceInfo.price * 100),
        },
        quantity: qty,
      });
      fulfil.push(`${blankKey}:${color}:${size}:${key}:${qty}`);
      parcel.push({ blank: blankKey, qty });
    }

    if (!line_items.length) {
      return Response.json({ error: 'no-valid-items' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      // Stripe's own receipt (2026-09-22). Myrie bought a hoodie and got nothing: the session carried no
      // receipt_email, so Stripe never mailed one, and our webhook returned before its email block. Setting
      // this makes Stripe issue its own itemised receipt for every payment, independent of our SMTP - so a
      // buyer is covered even if our mail path fails. `if_required` keeps guest checkout working.
      customer_creation: 'if_required',
      // The buyer pays shipping, not us, and at what CustomCat actually
      // charges for this basket rather than a flat guess. CustomCat quotes US
      // rates only, so the shop posts within the US.
      shipping_address_collection: { allowed_countries: ['US'] },
      shipping_options: await shippingOptions(parcel),
      success_url: `${origin}/store/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/store`,
      metadata: {
        type: 'customcat-merch',
        fulfil: fulfil.join(';').substring(0, 480),
      },
    });

    return Response.json({ url: session.url });
  } catch (e) {
    console.error('checkout error:', e);
    return Response.json({ error: e.message || 'checkout-failed' }, { status: 500 });
  }
}

export async function GET(req) {
  return Response.json({ error: 'use POST for checkout' }, { status: 405 });
}
