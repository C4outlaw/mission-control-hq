import { redirect } from 'next/navigation';

// The Academy is the home page. The old agency home is in _archive/site-2026-12-24.
export default function Home() {
  redirect('/academy');
}
