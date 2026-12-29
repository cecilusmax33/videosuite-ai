import Image from "next/image";

const siblings = [
  {
    name: "SecDork AI",
    tagline: "Find your exposed files before attackers do",
    href: "https://dorkshield.vercel.app",
  },
  {
    name: "ReelMind Studio",
    tagline: "AI video editing suite",
    href: "https://reelmind-studio.vercel.app",
  },
  {
    name: "MindStudio",
    tagline: "Describe an app, AI builds it",
    href: "https://mindstudio-appbuilder.vercel.app",
  },
  {
    name: "Aegis Terminal Academy",
    tagline: "Free gamified cybersecurity training",
    href: "https://aegis-terminal-pied.vercel.app",
  },
  {
    name: "AST Forge",
    tagline: "AI UI component generator",
    href: "https://execode-1.vercel.app",
  },
];

export default function CrossPromoFooter() {
  return (
    <section aria-label="More from Catalyst Vector AIA" className="mb-10">
      <h2 className="flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold uppercase tracking-wider text-dark-200 mb-4">
        <Image
          src="/brand/catalyst-vector-icon.webp"
          alt="Catalyst Vector AIA"
          width={28}
          height={28}
          className="rounded-md shrink-0"
        />
        More from Catalyst Vector AIA
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
        {siblings.map((sibling) => (
          <li key={sibling.href}>
            <a
              href={sibling.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block glass rounded-xl p-4 h-full hover:border-violet-500/30 transition-all group"
            >
              <span className="block text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                {sibling.name}
              </span>
              <span className="block text-xs text-dark-200 leading-relaxed mt-1">
                {sibling.tagline}
              </span>
            </a>
          </li>
        ))}
      </ul>
          <nav aria-label="Legal" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs">
        <a href="https://catalystvector-bio.vercel.app/terms.html" target="_blank" rel="noopener noreferrer">Terms of Service</a>
        <a href="https://catalystvector-bio.vercel.app/privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        <a href="https://catalystvector-bio.vercel.app/refunds.html" target="_blank" rel="noopener noreferrer">Refund Policy</a>
      </nav>
    </section>
  );
}
