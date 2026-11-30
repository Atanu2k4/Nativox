import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

const repository = "https://github.com/Atanu2k4/Nativox";

type FooterGroup = {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
};

const footerGroups: FooterGroup[] = [
  { heading: "Explore", links: [{ label: "Features", href: "#features" }, { label: "Workflow", href: "#workflow" }] },
  { heading: "Project", links: [
    { label: "About", href: `${repository}#-executive-summary`, external: true },
    { label: "Team", href: `${repository}#-contributors--academic-credits`, external: true },
  ] },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-paper">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid gap-14 border-b border-paper/15 pb-16 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-12 sm:pb-20">
          <div>
            <Link
              href="/"
              className="inline-block rounded-sm font-display text-[2.4rem] leading-none tracking-[-0.045em] transition-colors hover:text-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy active:opacity-75"
              aria-label="Nativox home"
            >
              nativox<span className="text-accent-light">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-base leading-7 text-paper/70">
              Hear every story in your language, with the voice that made it memorable.
            </p>
            <Link
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:border-accent-light hover:bg-paper/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy active:bg-paper/15"
              aria-label="View Nativox on GitHub (opens in a new tab)"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View on GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 sm:gap-x-20" aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div key={group.heading}>
                <h2 className="font-sub text-sm font-semibold text-paper/55">{group.heading}</h2>
                <ul className="mt-5 space-y-3.5">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="rounded-sm text-sm font-medium text-paper/85 transition-colors hover:text-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy active:text-paper"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-sm text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nativox</p>
          <a
            href="#top"
            className="w-fit rounded-sm font-medium text-paper/75 transition-colors hover:text-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy active:text-paper"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
