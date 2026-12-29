import LeadForm from "./LeadForm.jsx";

// A bare starting point with real structure, not a design. Replace every section with the approved plan
// and the chosen direction (one h1, an h2 per section, aria-labelledby on each section).
export default function App({ backend }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="/" className="brand">{"{{NAME}}"}</a>
        <a href="#contact" className="button">MISSING: the one action</a>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">MISSING: the headline from the approved plan</h1>
          <p className="lead">MISSING: one or two plain sentences.</p>
          <a href="#contact" className="button">MISSING: the one action</a>
        </section>
        <section id="contact" className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">MISSING: form heading</h2>
          <LeadForm backend={backend} />
        </section>
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {"{{NAME}}"}</p>
      </footer>
    </>
  );
}
