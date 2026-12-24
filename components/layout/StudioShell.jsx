import { AcademyHeader, AcademyFooter } from './AcademyShell';
import '../../app/studio/studio.css';

const pages = [
  ['/projects', 'Portfolio'],
  ['/studio', 'Studio & rates'],
  ['/agency', 'Business services'],
];

export default function StudioShell({ path, children }) {
  return <>
    <AcademyHeader path={path} />
    <main className="studio-site">
      <div className="studio-main">
        <nav className="work-nav" aria-label="Work with Myrie">
          {pages.map(([url, label]) => (
            <a key={url} href={url} aria-current={url === path ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        {children}
      </div>
    </main>
    <AcademyFooter />
  </>;
}
