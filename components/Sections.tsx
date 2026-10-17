import { facts, faqs, markets, results, services, site, splits, steps } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="tight">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Services</p>
          <h2>Everything the account needs, handled</h2>
          <p>One manager for the whole operation, so nothing falls between people.</p>
        </div>
        <div className="svc">
          {services.map((s) => (
            <article key={s.code}>
              <span className="code">{s.code}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Models() {
  return (
    <section id="models" className="band">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Business models</p>
          <h2>Two ways to run your store</h2>
          <p>
            Most accounts start on dropship. If you want more control over stock and shipping times, we can move to a
            stock model.
          </p>
        </div>
        <div className="models">
          <div className="model primary">
            <span className="tag">Default</span>
            <h3>Dropship model</h3>
            <p>Products ship straight from suppliers to your buyers. No warehouse, no upfront stock.</p>
            <ul>
              <li>Low starting cost</li>
              <li>Wide product range to test</li>
              <li>Fast to launch</li>
            </ul>
          </div>
          <div className="model">
            <span className="tag">Optional</span>
            <h3>Stock model</h3>
            <p>You hold inventory locally for faster delivery and stronger margins on proven products.</p>
            <ul>
              <li>Faster delivery times</li>
              <li>Better margins on winners</li>
              <li>Needs stock investment</li>
            </ul>
          </div>
        </div>

        <div className="sec-head split-head">
          <p className="eyebrow">Profit share</p>
          <h2>Simple, transparent split</h2>
        </div>
        <div className="splits">
          {splits.map((s) => (
            <div className="split" key={s.title}>
              <h3>{s.title}</h3>
              <div className="ratio">
                {s.agency}
                <em>/</em>
                {s.client}
              </div>
              <div
                className="bar"
                role="img"
                aria-label={`${s.client} percent to you, ${s.agency} percent to ${site.name}`}
              >
                <i className="a" style={{ width: `${s.client}%` }} />
                <i className="c" style={{ width: `${s.agency}%` }} />
              </div>
              <div className="legend">
                <span>
                  <b style={{ background: "var(--tape)" }} />
                  You {s.client}%
                </span>
                <span>
                  <b style={{ background: "color-mix(in srgb, var(--band-ink) 35%, transparent)" }} />
                  {site.name} {s.agency}%
                </span>
              </div>
              <p>{s.note}</p>
            </div>
          ))}
        </div>
        <p className="taxnote">Taxes apply to both parties. Each side is responsible for tax on its own share of the profit.</p>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">How it works</p>
          <h2>From first call to first payout</h2>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Markets() {
  return (
    <section id="markets" className="tight">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Marketplaces</p>
          <h2>Where I sell</h2>
        </div>
        <div className="markets">
          {markets.map((m) => (
            <div className="mkt" key={m.code}>
              <div className="head">
                <span className="cc">{m.code}</span>
                <span className="cur">{m.currency}</span>
              </div>
              <span className="site">{m.site}</span>
              <p>{m.note}</p>
              <span className="pill">{m.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const money = (symbol: string, n: number, decimals = 0) =>
  symbol + n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export function Results() {
  return (
    <section id="results" className="tight">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Results · eBay UK &amp; Australia</p>
          <h2>Real numbers from accounts I manage</h2>
          <p>Figures from eBay Seller Hub listings sales reports for one full month on each marketplace.</p>
        </div>
        {results.map((r) => {
          const max = Math.max(...r.top.map((t) => t.sales));
          return (
            <div className="mkt-block" key={r.market}>
              <h3 className="mkt-title">
                <span>{r.market}</span>
                <small>
                  {r.period} · {r.currency}
                </small>
              </h3>
              <div className="res-grid">
                <div className="kpi">
                  <span className="l">Total sales</span>
                  <span className="v">{money(r.symbol, r.totalSales)}</span>
                  <p>{r.taxNote}</p>
                </div>
                <div className="kpi">
                  <span className="l">Units sold</span>
                  <span className="v">{r.units}</span>
                  <p>{r.unitsNote}</p>
                </div>
                <div className="kpi">
                  <span className="l">Avg. selling price</span>
                  <span className="v">{money(r.symbol, r.avgPrice, 2)}</span>
                  <p>{r.avgNote}</p>
                </div>
                <div className="kpi">
                  <span className="l">Net after eBay fees</span>
                  <span className="v">{money(r.symbol, r.net)}</span>
                  <p>Fees were {r.feePct}% of sales</p>
                </div>
              </div>
              <div className="tops" aria-label={`Top products by sales, ${r.market}, ${r.period}`}>
                <h3>Top products by sales</h3>
                {r.top.map((t) => (
                  <div className="trow" key={t.name}>
                    <span className="nm">
                      {t.name}
                      <small>{t.sold} sold</small>
                    </span>
                    <span className="track">
                      <span className="fill" style={{ width: `${((t.sales / max) * 100).toFixed(1)}%` }} />
                    </span>
                    <span className="amt">{money(r.symbol, t.sales)}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <p className="fine">
          Net after eBay fees is total sales minus eBay selling costs (final value, promoted listing and other fees). It
          is before product and supplier costs, so it is not profit. The two markets cover different months and
          currencies, so they are shown separately. Store names and listing IDs are kept private.
        </p>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section>
      <div className="wrap record">
        <div className="about">
          <p className="eyebrow">Who runs it</p>
          <h2>Hi, I&apos;m {site.owner}</h2>
          <p>
            I&apos;ve spent about a year and a half running eBay dropshipping accounts, both my own and for clients,
            including a UK limited company.
          </p>
          <p>
            I have a Computer Science degree, so I treat a store like a system: research before listing, tracked
            numbers, and processes that keep the account healthy as it grows.
          </p>
        </div>
        <dl className="facts" aria-label="Track record">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="tight">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions</h2>
        </div>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
