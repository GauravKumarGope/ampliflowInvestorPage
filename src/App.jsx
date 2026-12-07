import { useEffect, useState } from "react";
import InvestorsPage from "./investors/InvestorsPage.jsx";
import { site } from "./investors/content.js";

const Brand = () => (
  <a className="brand" href="/" aria-label="Ampliflow home"><b>{site.name.bold}</b><span>{site.name.light}</span></a>
);

const Chevron = () => (
  <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
);

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="site-topbar" />
      <header className="site-header">
        <div className="site-header-in">
          <Brand />
          <nav className={`site-nav${open ? " open" : ""}`} aria-label="Main">
            {site.nav.map((n) =>
              n.items ? (
                <div className="dd" key={n.label}>
                  <button className="nav-btn" aria-haspopup="true">{n.label} <Chevron /></button>
                  <div className="menu">{n.items.map(([l, h]) => (<a key={l} href={h}>{l}</a>))}</div>
                </div>
              ) : (
                <a key={n.label} href={n.href}>{n.label}</a>
              )
            )}
          </nav>
          <div className="site-actions">
            <a className="pill" href="/founding-members">Founding members</a>
            <a className="signin" href="/sign-in">[ Sign in ]</a>
          </div>
          <button className="menu-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        </div>
      </header>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="foot-main">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <Brand />
            <p>{site.tagline}</p>
            <div>
              <a className="foot-social" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Ampliflow on LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
            </div>
            <div className="foot-status">{site.status}</div>
          </div>
          {site.footer.map((c) => (
            <div className="foot-col" key={c.title}>
              <h4>{c.title}</h4>
              <ul>{c.links.map(([l, h]) => (<li key={l}><a href={h}>{l}</a></li>))}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="foot-bar">
        <div className="wrap">
          <span>© 2026 Ampliflow. All rights reserved.</span>
          <nav aria-label="Legal">{site.legal.map(([l, h]) => (<a key={l} href={h}>{l}</a>))}</nav>
          <span className="motto">{site.motto}</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    document.title = "Investors. Ampliflow: $700K angel round, June 2026";
  }, []);

  return (
    <>
      <a href="#main" style={{ position: "absolute", left: -9999 }}>Skip to content</a>
      <SiteHeader />
      <InvestorsPage />
      <SiteFooter />
    </>
  );
}