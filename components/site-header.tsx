"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";

const navItems = [
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/about/", label: "About" },
  { href: "/certifications/", label: "Certifications" },
  { href: "/contact/", label: "Contact" }
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="site-name">Dinupa Devinda</Link>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={path.startsWith(item.href.slice(0, -1)) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="header-cv" href={profile.links.cv} download>Download CV</a>
      </div>
    </header>
  );
}
