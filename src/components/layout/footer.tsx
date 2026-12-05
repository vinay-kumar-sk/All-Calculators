import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/tools", label: "All Tools" },
  { to: "/calculators", label: "Calculators" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">Useful Tools. One Simple Place.</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-medium">Explore</p>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-medium">Contact</p>
          <a
            href="mailto:vinphoenixofficial@gmail.com"
            className="mt-3 inline-block text-sm font-medium tracking-wide text-muted-foreground hover:text-foreground"
          >
            vinphoenixofficial@gmail.com
          </a>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-sm text-muted-foreground">
        © 2026 All Calculators. All rights reserved.
      </div>
    </footer>
  );
}
