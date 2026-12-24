import { AcademyHeader, AcademyFooter } from '../../components/layout/AcademyShell';

export const metadata = {
  title: 'Prompt Packs — The Lost Jamaican',
  description:
    'Explore video prompt packs from Myrie AI Academy, with copyable exercises, scene templates and production notes from The Lost Jamaican.',
  alternates: {
    canonical: 'https://www.myriehq.com/prompts',
  },
  openGraph: {
    title: 'Prompt Packs — The Lost Jamaican',
    description:
      'Practice AI storytelling with project guides and scene prompts from The Lost Jamaican.',
    url: 'https://www.myriehq.com/prompts',
    type: 'website',
    images: [{ url: '/prompts/covers/prompt-guide-academy-v3.jpg', width: 1080, height: 1440, alt: 'The Lost Jamaican Prompt Packs' }],
  },
};

export default function PromptsLayout({ children }) {
  return <><AcademyHeader path="/prompts" />{children}<AcademyFooter /></>;
}
