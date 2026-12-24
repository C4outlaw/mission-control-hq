import { pageMeta } from '../../lib/seo';
import { AcademyHeader, AcademyFooter } from '../../components/layout/AcademyShell';
import LanguageToggle from '../../components/layout/LanguageToggle';
import ThemeToggle from '../../components/layout/ThemeToggle';
import StoreClient from '../../components/sections/StoreClient';
import './store.css';
import './store-dark.css';
import './academy-shop.css';

export const metadata = pageMeta({
  title: 'The Lost Jamaican Store',
  description:
    'Jamaican slang tees and hoodies from The Lost Jamaican: Wah Gwaan, Likkle But Tallawah, 876 and more. Printed to order, delivered in 5 to 10 business days.',
  path: '/store',
});

export default function StorePage() {
  return (
    // Dark is the store default. Rendered here rather than set from an effect
    // so the page never paints light first and then flips.
    <div className="myrie-marketing site" data-store-theme="dark">
      <AcademyHeader path="/store" />
      <div className="merch-academy">
        <StoreClient />
        <div className="shop-preferences"><LanguageToggle /><ThemeToggle /></div>
      </div>
      <AcademyFooter />
    </div>
  );
}
