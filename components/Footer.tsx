import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {site.name}. eBay account management for UK, Australia and US sellers.
        </span>
        <span>
          <Link href="/privacy">Privacy policy</Link> · Independent service. Not affiliated with eBay Inc.
        </span>
      </div>
    </footer>
  );
}
