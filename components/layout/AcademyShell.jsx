import { masthead, foot } from '../../lib/academy-shell.mjs';

export function AcademyHeader({ path }) {
  return <header className="hq-head" dangerouslySetInnerHTML={{ __html: masthead(path) }} />;
}

export function AcademyFooter() {
  return <footer className="hq-foot" dangerouslySetInnerHTML={{ __html: foot }} />;
}
