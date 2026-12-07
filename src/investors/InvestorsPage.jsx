import { useState } from "react";
import "./investors.css";
import {
  round, summary, backers, anonymityNote, fundsView, fundsSentence, total,
  terms, money, month, runwayGapMonths,
} from "./content.js";

const nowYm = new Date().toISOString().slice(0, 7);
const Term = ({ k, children }) => {
  const def = terms.find(([t]) => t.toLowerCase() === k.toLowerCase())?.[1];
  return <abbr className="term" title={def} tabIndex={0}>{children ?? k}</abbr>;
};

function Hero() {
  return (
    <header className="hero wrap">
      <h1>
        $700K to take Ampliflow from beta to <em>first 1,000</em> customers.
      </h1>
      <p className="sub">{summary}</p>
      <p className="sub">
        We closed a {money(round.amountUsd)} angel round in {month(round.closed)} from {round.investors} operator
        angels in B2B SaaS sales. Below: the round, the people behind it, and where the money goes.
      </p>
      <div className="actions">
        <a className="btn" href="#interest">Join the seed early list</a>
        <a className="btn ghost" href="#round">See the round</a>
      </div>
      <p className="label updated">Last updated {month(round.lastUpdated.slice(0, 7))}</p>
    </header>
  );
}

function Round() {
  return (
    <section className="section" id="round" aria-labelledby="round-h" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <div className="frame round">
          <div className="round-top">
            <h2 id="round-h">The round</h2>
            <span className="label">Angel round · closed {month(round.closed)}</span>
          </div>

          <div className="big-grid">
            <div className="big">
              <span className="label">Raised</span>
              <span className="num accent">{money(round.amountUsd)}</span>
              <p><Term k="SAFE">SAFE</Term> (<Term k="Post-money">post-money</Term>) from {round.investors} angels.</p>
            </div>
            <div className="big">
              <span className="label"><Term k="Runway">Runway</Term> to</span>
              <span className="num">{round.runway.label}</span>
              <p>Cash lasts through this date at the planned spend.</p>
            </div>
            <div className="big">
              <span className="label">Next milestone</span>
              <span className="num">{round.goal.short}</span>
              <p>{round.goal.label} by {round.goal.labelDate}.</p>
            </div>
          </div>

          <details className="more">
            <summary>Round details and plain-English terms</summary>
            <dl className="facts">
              <div><dt>Round type</dt><dd>{round.type}</dd></div>
              <div><dt>Valuation cap</dt><dd>{round.cap ?? "Terms shared on request"}</dd></div>
              <div><dt>Closed</dt><dd>{month(round.closed)} ({round.closeNote})</dd></div>
              <div><dt>Investors</dt><dd>{round.investors} angels</dd></div>
              <div><dt>Stage</dt><dd>{round.stage}; beta opened {month(round.betaOpened)} with {round.betaUsers} users</dd></div>
              <div><dt>Use of funds</dt><dd>Sales, team and infrastructure (below)</dd></div>
            </dl>
            <div className="glossary">
              {terms.map(([t, d]) => (<p key={t}><b>{t}:</b> {d}</p>))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const items = [
    { when: month(round.closed), what: "Angel round closed", ym: round.closed },
    { when: month(round.betaOpened), what: "Beta opened", ym: round.betaOpened },
    { when: round.seedOpens ? month(round.seedOpens) : "Date to be confirmed", what: "Seed conversations open", ym: round.seedOpens },
    { when: round.runway.label, what: "Runway ends", ym: round.runway.ym, warn: runwayGapMonths > 0 },
    { when: round.goal.labelDate, what: `Goal: ${round.goal.label}`, ym: round.goal.ym },
  ];
  return (
    <section className="section alt" aria-labelledby="tl-h">
      <div className="wrap">
        <h2 className="h2" id="tl-h">Timeline</h2>
        <p className="sub">What has happened, and what the round has to deliver.</p>
        <ol className="timeline">
          {items.map((i) => (
            <li key={i.what} className={i.ym && i.ym <= nowYm ? "done" : ""}>
              <div className="when">{i.when}</div>
              <div className="what">{i.what}</div>
              {i.warn && import.meta.env?.DEV && (
                <div className="warn">Dev warning: runway ends {runwayGapMonths} months before the goal.</div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Backers() {
  return (
    <section className="section" aria-labelledby="bk-h">
      <div className="wrap">
        <h2 className="h2" id="bk-h">Three operator angels</h2>
        <p className="sub">
          No funds, no scouts. Each person who wrote a check has run outbound, built sales teams, or sold the
          kind of product we're building.
        </p>
        <p className="note">{anonymityNote}</p>
        <div className="backers">
          {backers.map((b) => (
            <article className="frame backer" key={b.title}>
              <h3>{b.title}</h3>
              <span className="role">{b.role}</span>
              <p>{b.bio}</p>
              <span className="private">Identity held in confidence</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Funds() {
  return (
    <section className="section alt" aria-labelledby="uf-h">
      <div className="wrap">
        <h2 className="h2" id="uf-h">Where the {money(round.amountUsd)} goes</h2>
        <p className="sub">{fundsSentence} No agency spend, no paid ads until we have a working sales motion.</p>

        <div className="bar" role="img" aria-label={fundsView.map((f) => `${f.label} ${f.pct}%`).join(", ")}>
          {fundsView.map((f) => (<span key={f.id} style={{ "--c": f.c, width: `${f.pct}%` }} />))}
        </div>

        <table className="funds">
          <thead>
            <tr><th scope="col">Item</th><th scope="col" className="r">Share</th><th scope="col" className="r">Amount</th></tr>
          </thead>
          <tbody>
            {fundsView.map((f) => (
              <tr key={f.id}>
                <td>
                  <div className="item" style={{ "--c": f.c }}>
                    <span className="sw" />
                    <span><b>{f.label}</b><small>{f.note}</small></span>
                  </div>
                </td>
                <td className="r">{f.pct}%</td>
                <td className="r">≈ {money(f.usd)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><td>Total</td><td className="r">100%</td><td className="r">{money(total)}</td></tr>
          </tfoot>
        </table>
        <p className="careers">Interested in the sales role or an internship? See <a href="/careers">Careers</a>.</p>
      </div>
    </section>
  );
}

function Interest() {
  const [f, setF] = useState({ name: "", email: "", role: "", cheque: "", about: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\nFirm or role: ${f.role}\nTypical cheque: ${f.cheque}\n\nBackground:\n${f.about}`;
    window.location.href = `mailto:${round.contactEmail}?subject=${encodeURIComponent("Seed interest: " + f.name)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section className="section" id="interest" aria-labelledby="in-h">
      <div className="wrap cta">
        <div>
          <h2 className="h2" id="in-h">Want to invest in the seed?</h2>
          <p className="sub">
            The angel round is closed. Seed conversations open {round.seedOpens ? month(round.seedOpens) : "soon (date to be confirmed)"}.
            Tell us who you are and we'll reach out first. We're looking for operators in B2B sales and outbound infrastructure.
          </p>
        </div>
        <form className="form" onSubmit={submit}>
          <label>Name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
          <label>Firm or role<input required value={f.role} onChange={set("role")} /></label>
          <label>
            Typical cheque size
            <select value={f.cheque} onChange={set("cheque")}>
              <option value="">Prefer not to say</option>
              <option>Under $25K</option><option>$25K to $100K</option><option>Over $100K</option>
            </select>
          </label>
          <label>Relevant background<textarea value={f.about} onChange={set("about")} /></label>
          <button className="btn" type="submit">Join the early list</button>
          <p className="fine">This opens your email app with the details filled in.</p>
        </form>
      </div>
    </section>
  );
}

export default function InvestorsPage() {
  return (
    <main className="inv" id="main">
      <Hero />
      <Round />
      <Timeline />
      <Backers />
      <Funds />
      <Interest />
    </main>
  );
}