import Link from 'next/link';
import { navItems, site } from '@/data/site';

export function Footer() {
  const socialEntries = Object.entries(site.socials).filter(([, value]) => Boolean(value));

  return (
    <footer className="border-t border-border bg-[#0A0A0C] text-white">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[clamp(2.6rem,8vw,6rem)] font-semibold uppercase tracking-[-0.06em]">AEVORA</div>
            <p className="mt-3 text-base text-white/70">Built with curiosity. Powered by intelligence.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            {socialEntries.map(([key, value]) => (
              <a key={key} href={value} target="_blank" rel="noopener noreferrer" className="capitalize transition-colors hover:text-white">
                {key}
              </a>
            ))}
          </div>
          <p className="text-sm text-white/60">© {new Date().getFullYear()} AEVORA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
