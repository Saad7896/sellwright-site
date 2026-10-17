import { markets, splits } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">eBay UK · Australia · US</p>
          <h1>
            Your eBay store, <span className="tape">run end to end.</span>
          </h1>
          <p className="lede">
            I run eBay seller accounts for business owners: product hunting, listings, orders, customer service and
            account health. You keep ownership of the account. We split the profit.
          </p>
          <div className="ctas">
            <a className="btn" href="#contact">Book a discovery call</a>
            <a className="btn ghost" href="#models">See the profit split</a>
          </div>
        </div>
        <aside className="ticket" aria-label="Summary of markets and profit split">
          <span className="stamp">Now onboarding</span>
          <div className="t-head">
            <span>Dispatch sheet</span>
            <span>SW-01</span>
          </div>
          {markets.map((m) => (
            <div className="t-row" key={m.code}>
              <span className="flag">{m.code}</span>
              <span>{m.site}</span>
              <span className="dim">{m.currency}</span>
            </div>
          ))}
          <div className="t-foot">
            {splits.map((s, i) => (
              <div key={s.title}>
                <span className="cap">{i === 0 ? "You invest" : "No investment"}</span>
                <span className="big">
                  {s.agency} / {s.client}
                </span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
