/**
 * The place a buyer comes back to.
 *
 * Reached from the confirmation page with both fields already filled, or
 * typed in cold from a receipt email.
 */

import { AcademyHeader, AcademyFooter } from '../../../components/layout/AcademyShell';
import OrderLookup from './OrderLookup';
import '../store.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Check on your order | The Lost Jamaican',
  description: 'Look up a Lost Jamaican order with your order number and email.',
};

export default async function OrdersPage({ searchParams }) {
  const { number = '', email = '' } = await searchParams;

  return (
    <><AcademyHeader path="/store" /><main className="ord-page">
      <div className="ord-wrap">
        <p className="ord-eyebrow">The Lost Jamaican</p>
        <h1 className="ord-head">Check on your order</h1>
        <p className="ord-lede">
          Find your order number on your receipt. It looks like <strong>TLJ-XXXXXXXX</strong>.
        </p>
        <OrderLookup initialNumber={number} initialEmail={email} />
      </div>
    </main><AcademyFooter /></>
  );
}
