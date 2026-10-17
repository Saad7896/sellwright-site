import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/content";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#models", label: "Models & split" },
  { href: "/#process", label: "How it works" },
  { href: "/#results", label: "Results" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="top">
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label={`${site.name} home`}>
          <Logo />
          <span className="word">
            {site.name}
            <small>{site.tagline}</small>
          </span>
        </Link>
        <nav aria-label="Main">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="btn" href="/#contact">
          Work with me
        </Link>
      </div>
    </header>
  );
}
