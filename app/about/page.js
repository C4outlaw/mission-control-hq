import { redirect } from 'next/navigation';

// Preserve older profile links while keeping a single instructor biography.
export default function AboutPage() {
  redirect('/academy#about');
}
