"use client";

import { useState } from "react";
import { site } from "@/lib/content";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Copied.");
    } catch {
      setStatus("Couldn't copy automatically. Select the address above and copy it.");
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div>
          <h2>Let&apos;s run your store.</h2>
          <p>Tell me which marketplace you sell on and whether you&apos;d like to invest. I&apos;ll reply with next steps.</p>
        </div>
        <div className="mailbox">
          <span className="lbl">Email</span>
          <span className="addr">{site.email}</span>
          <div className="row">
            <a className="btn" href={`mailto:${site.email}?subject=eBay%20account%20management`}>
              Email me
            </a>
            <button className="btn ghost" type="button" onClick={copy}>
              Copy address
            </button>
          </div>
          <span className="status" aria-live="polite">
            {status}
          </span>
        </div>
      </div>
    </section>
  );
}
