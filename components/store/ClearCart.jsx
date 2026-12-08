'use client';

import { useEffect } from 'react';

/** Empties the saved shopping bag once an order is confirmed as paid. */
export default function ClearCart() {
  useEffect(() => {
    try { window.localStorage.removeItem('tlj-cart'); } catch {}
  }, []);
  return null;
}
