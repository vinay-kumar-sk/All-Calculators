import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { SearchBar } from "@/components/search-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/tools", label: "All Tools" },
  { to: "/calculators", label: "Calculators" },
  { to: "/daily-tools", label: "Daily Tools" },
  { to: "/text-tools", label: "Text Tools" },
  { to: "/developer-tools", label: "Developer Tools" },
  { to: "/file-tools", label: "File Tools" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Logo />
        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground",
                pathname === l.to && "text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md hover:bg-muted"
            aria-label="Search tools"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="size-5" />
          </button>
          <Link
            to="/favorites"
            className="inline-flex size-11 items-center justify-center rounded-md hover:bg-muted"
            aria-label="Favorites"
          >
            <Heart className="size-5" />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md hover:bg-muted lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {searchOpen ? (
        <div className="border-t border-border bg-background px-4 py-3 sm:px-6">
          <div className="mx-auto max-w-2xl">
            <SearchBar onPick={() => setSearchOpen(false)} autoFocus />
          </div>
        </div>
      ) : null}
      {menuOpen ? (
        <nav
          className="border-t border-border bg-background px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center rounded-md px-2 text-base font-medium text-muted-foreground",
                    pathname === l.to && "text-foreground",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/favorites"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-md px-2 text-base font-medium text-muted-foreground"
              >
                Favorites
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
