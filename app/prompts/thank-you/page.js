export const metadata = { title: 'Thank you — Prompt Packs', robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <main className="hq-receipt">
      <small>MYRIE AI ACADEMY</small>
      <h1>Check your inbox for your pack.</h1>
      <p>We send download links to the email address you used at checkout. Save each file within 72 hours. Start with the practice file, then open the PDF or extract the ZIP.</p>
      <p>Missing an email? Check your spam folder or <a href="mailto:myriework@gmail.com">contact us</a> for help.</p>
      <a href="/academy#resources">Try the free prompt builder →</a>
      <p><a href="/prompts">Back to prompt packs</a></p>
    </main>
  );
}
