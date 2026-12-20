import publications from "../data/publications.json";

type Publication = (typeof publications)[number];

function Cover({ issue }: { issue: Publication }) {
  return (
    <div className="issue-cover" aria-label={`${issue.title} — LearnWithJulfy Volume ${issue.volume}`}>
      <div className="cover-border">
        <div className="cover-top">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        <div className="cover-kicker">LEARNWITHJULFY PUBLICATIONS</div>
        <div className="cover-title">{issue.title}</div>
        <div className="cover-subtitle">{issue.subtitle}</div>
        <div className="cover-rule" />
        <div className="cover-volume">খণ্ড {issue.volume}</div>
        <div className="cover-bottom">MONTHLY DIGITAL EDITION · 2027</div>
      </div>
    </div>
  );
}

export default function Home() {
  const latest = publications[0];
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="LearnWithJulfy home">
          <span className="brand-mark">LJ</span>
          <span>LearnWithJulfy<small> DIGITAL LIBRARY</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#library">Library</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-ornament" aria-hidden="true">✧</div>
        <p className="eyebrow">THE MONTHLY PUBLICATION ARCHIVE</p>
        <h1>Knowledge.<br/><em>Reflection.</em><br/>Transformation.</h1>
        <p className="hero-copy">A considered collection of monthly publications from LearnWithJulfy. One new volume, preserved here every month.</p>
        <a className="gold-button" href="#library">Explore the library <span>↗</span></a>
        <div className="hero-index"><span>EST. 2026</span><span>INDEPENDENT DIGITAL PUBLICATIONS</span></div>
      </section>

      <section className="library-section" id="library">
        <div className="section-heading">
          <div><p className="eyebrow dark">THE COLLECTION</p><h2>Published volumes</h2></div>
          <span className="count">{String(publications.length).padStart(2,"0")} EDITION{publications.length === 1 ? "" : "S"}</span>
        </div>
        <article className="publication-card">
          <a className="cover-link" href={latest.readerUrl} aria-label={`Read ${latest.title}`}>
            <Cover issue={latest}/>
          </a>
          <div className="publication-info">
            <div className="issue-label"><span>NOW IN THE ARCHIVE</span><span>VOL. {latest.volume}</span></div>
            <h3>{latest.title}</h3>
            <p className="subtitle">{latest.subtitle}</p>
            <p className="description">{latest.description}</p>
            <dl className="metadata">
              <div><dt>Published</dt><dd>{latest.displayDate}</dd></div>
              <div><dt>Language</dt><dd>{latest.language}</dd></div>
              <div><dt>Format</dt><dd>{latest.format}</dd></div>
              <div><dt>Chapters</dt><dd>{latest.chapters}</dd></div>
            </dl>
            <a className="read-button" href={latest.readerUrl}>Read this volume <span>→</span></a>
            <p className="free-note">◇ Free for Dawah · Not for resale</p>
          </div>
        </article>
        <p className="archive-note">Every monthly issue is preserved as a separate, permanent reading edition.</p>
      </section>

      <section className="about-section" id="about">
        <p className="eyebrow">OUR PURPOSE</p>
        <h2>A growing library.<br/><em>A lasting record.</em></h2>
        <p>LearnWithJulfy publishes a new volume on the first day of each month. This library keeps every edition organised, accessible and easy to revisit.</p>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="/">LearnWithJulfy</a>
        <p>Monthly publications · Preserved with purpose</p>
        <span>© {new Date().getFullYear()} LearnWithJulfy. All rights reserved.</span>
      </footer>
    </main>
  );
}
