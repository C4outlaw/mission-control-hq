import Stripe from 'stripe';
import { shippingOptions } from '../../../lib/customcat-shipping';

import { CATALOGUE } from '../../../lib/store-unified';
import cc from '../../../lib/customcat-map.json';

export const runtime = 'nodejs';

export async function POST(req) {
  try {
    const sKey = process.env.STRIPE_SECRET_KEY;
    if (!sKey) return Response.json({ error: 'Stripe is not configured' }, { status: 500 });
    const stripe = new Stripe(sKey);

    const { items = [] } = await req.json().catch(() => ({}));
    if (!Array.isArray(items) || !items.length) {
      return Response.json({ error: 'empty-cart' }, { status: 400 });
    }

    if (items.length > 20) return Response.json({ error: 'Please check out up to 20 items at a time.' }, { status: 400 });
    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.myriehq.com';
    const line_items = [];
    const fulfil = [];
    const parcel = [];
    for (const it of items) {
      const product = CATALOGUE.find(p => p.source === 'customcat' && p.sellable && p.id === it?.key);
      const { color, size, qty = 1, blank: blankKey } = it || {};
      if (!product || product.blank !== blankKey || !product.colors.includes(color) ||
          !product.sizes.includes(size) || !cc.blanks[blankKey]?.variants?.[`${color}|${size}`]?.catalogSku) {
        return Response.json({ error: 'Please remove the unavailable item and select a current size.' }, { status: 400 });
      }
      if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
        return Response.json({ error: 'Choose 1 to 10 of each size and design per order.' }, { status: 400 });
      }
      const key = product.id;
      const productName = `${product.name} - ${product.kindName}`;
      line_items.push({
        price_data: {
          currency: 'usd',
          product_data: { name: `${productName} (${color} / ${size})` },
          unit_amount: product.price,
        },
        quantity: qty,
      });
      fulfil.push(`${blankKey}:${color}:${size}:${key}:${qty}`);
      parcel.push({ blank: blankKey, qty });
    }

    if (!line_items.length) {
      return Response.json({ error: 'no-valid-items' }, { status: 400 });
    }

    // Fulfilment and order lookup join these fields before reading the items.
    const fields = fulfil.join(';').match(/.{1,480}/g);
    if (fields.length > 4) return Response.json({ error: 'Please split this bag into two orders.' }, { status: 400 });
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
        ...Object.fromEntries(fields.map((part, i) => [i ? 'fulfil' + (i + 1) : 'fulfil', part])),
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
