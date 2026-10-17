import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} handles personal information.`,
};

export default function Privacy() {
  return (
    <main className="wrap">
      <article className="prose">
        <p className="eyebrow">Last updated October 2026</p>
        <h1>Privacy policy</h1>

        <p>
          This website is run by {site.name}, an independent eBay account management service. This page explains what
          information we collect and how we use it.
        </p>

        <h2>What we collect</h2>
        <p>This website has no sign-up, no contact form and no tracking cookies. We only receive personal information when you email us. That can include:</p>
        <ul>
          <li>Your name and email address</li>
          <li>Details about your business and eBay account that you choose to share</li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry</li>
          <li>To prepare and deliver account management services you agree to</li>
          <li>To send monthly statements to clients</li>
        </ul>
        <p>We do not sell your information or share it with anyone except where needed to deliver the service or required by law.</p>

        <h2>Client account data</h2>
        <p>
          When we manage an eBay account, we access order, listing and buyer information only to run that account. We do
          not publish client store names, listing IDs or buyer details. Any figures shown on this website are anonymous.
        </p>

        <h2>Hosting</h2>
        <p>This website is hosted on Vercel, which may keep standard server logs such as IP addresses for security and performance.</p>

        <h2>Your rights</h2>
        <p>
          You can ask us to show, correct or delete the information we hold about you. Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </main>
  );
}
