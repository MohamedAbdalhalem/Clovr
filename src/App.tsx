import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";

type Theme = "light" | "dark";

const STORE = "https://clovr-store.myeasyorders.com/";

const links = [
  {
    name: "Store",
    handle: "clovr-store.myeasyorders.com",
    href: STORE,
    note: "The official shop",
  },
  {
    name: "Instagram",
    handle: "@clovr.wear4",
    href: "https://www.instagram.com/clovr.wear4",
    note: "The daily edit",
  },
  {
    name: "TikTok",
    handle: "@clovrwear",
    href: "https://www.tiktok.com/@clovrwear",
    note: "See the brand move",
  },
  {
    name: "Facebook",
    handle: "CLOVR",
    href: "https://www.facebook.com/share/1JecGcpAyE/",
    note: "News and updates",
  },
] as const;

const tones = [
  { name: "Black", value: "Ink", hex: "#161616", ink: "#F4F0E8" },
  { name: "Off-white", value: "Cream", hex: "#F4F0E8", ink: "#551C29" },
  { name: "Burgundy", value: "House", hex: "#551C29", ink: "#F4F0E8" },
  { name: "Olive", value: "Field", hex: "#5E6444", ink: "#F4F0E8" },
] as const;

const ideas = [
  {
    index: "01",
    title: "One identity",
    copy: "Burgundy, off-white, and black hold the brand together. The CLOVR mark stays the same on every piece.",
  },
  {
    index: "02",
    title: "Your expression",
    copy: "Colour and graphic are the details you choose. Same house, a different way of wearing it.",
  },
  {
    index: "03",
    title: "Everyday",
    copy: "Streetwear made to be worn on ordinary days. Character comes from the cut of the details, not from a single occasion.",
  },
] as const;

function readTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("clovr-theme", theme);
  }, [theme]);

  const rise: Variants = reduce
    ? {}
    : {
        hidden: { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
        },
      };

  return (
    <div className="clovr-page min-h-dvh bg-canvas text-ink">
      <div className="border-b border-cream/10 bg-brand text-cream">
        <p className="mx-auto max-w-6xl px-5 py-2.5 text-center text-[11px] font-medium tracking-[0.14em] uppercase sm:text-xs">
          Cash on delivery or InstaPay
          <span className="mx-2 opacity-50" aria-hidden>
            ·
          </span>
          Free shipping in Tanta
          <span className="mx-2 opacity-50" aria-hidden>
            ·
          </span>
          100 EGP elsewhere
        </p>
      </div>

      <header className="sticky top-0 z-20 border-b border-line bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="group flex items-center gap-3" aria-label="CLOVR home">
            <span className="brand-mark grid size-9 place-items-center rounded-full bg-brand font-serif text-sm text-cream">
              C
            </span>
            <span className="font-serif text-xl tracking-[0.26em] sm:text-2xl">CLOVR</span>
          </a>
          <div className="flex items-center gap-2">
            <a
              href={STORE}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-10 items-center rounded-full border border-line px-4 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:bg-raised sm:inline-flex"
            >
              Shop
            </a>
            <button
              type="button"
              onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
              className="inline-flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-raised"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              <ThemeIcon theme={theme} />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-24">
          <motion.div
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
            }}
          >
            <motion.p
              variants={rise}
              className="eyebrow text-[11px] font-medium tracking-[0.28em] text-signal uppercase sm:text-xs"
            >
              Streetwear essentials · Tanta
            </motion.p>
            <motion.h1
              variants={rise}
              className="mt-5 font-serif text-[3.25rem] leading-[0.9] font-medium tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]"
            >
              Everyday
              <br />
              <em className="font-medium text-signal">with character.</em>
            </motion.h1>
            <motion.p
              variants={rise}
              className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
            >
              Three graphics. Four signature colours. CLOVR is built so the
              identity stays constant, and the way you wear it does not.
            </motion.p>
            <motion.div variants={rise} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={STORE}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium tracking-[0.14em] text-accent-ink uppercase transition-transform hover:-translate-y-0.5"
              >
                Visit the store
              </a>
              <a
                href="#find"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-line px-6 text-sm font-medium tracking-[0.14em] uppercase transition-colors hover:bg-raised"
              >
                Our links
              </a>
            </motion.div>
          </motion.div>

          <motion.figure
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hero-figure relative"
          >
            <img
              src="/clovr-logo.png"
              alt="CLOVR, streetwear essentials"
              className="aspect-[16/10] w-full object-cover"
            />
          </motion.figure>
        </section>

        <section className="border-y border-line bg-raised/70">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] text-signal uppercase">
                Our story
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.05] font-medium sm:text-5xl">
                One identity.
                <br />
                Your expression.
              </h2>
            </div>
            <div className="max-w-xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                CLOVR is a streetwear brand whose identity brings burgundy,
                off-white, and black together. The house graphics are the
                Knight, the Eye and Hands, and the CLOVR mark itself.
              </p>
              <p>
                The identity stays the same. You choose the colour and the
                detail that says something of your own.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] text-signal uppercase">
                The colour edit
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-none font-medium sm:text-5xl">
                Four tones. Your choice.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Every piece is offered in the same four colours, so the wardrobe
              stays in one family.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {tones.map((tone) => (
              <li key={tone.name}>
                <div
                  className="tone-card flex min-h-44 flex-col justify-between p-4 sm:min-h-52 sm:p-5"
                  style={{ backgroundColor: tone.hex, color: tone.ink }}
                >
                  <span className="text-[11px] tracking-[0.22em] uppercase opacity-80">
                    {tone.value}
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl">{tone.name}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-3">
            {ideas.map((idea) => (
              <article
                key={idea.index}
                className="border-b border-line px-5 py-10 sm:px-8 lg:border-r lg:border-b-0 lg:last:border-r-0"
              >
                <p className="font-serif text-sm tracking-[0.22em] text-signal">{idea.index}</p>
                <h3 className="mt-4 font-serif text-3xl font-medium">{idea.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                  {idea.copy}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="find" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.28em] text-signal uppercase">
              Find CLOVR
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-none font-medium sm:text-5xl">
              The places we actually are.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Scan, follow, or shop. These are the links for the brand.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {links.map((link) => (
              <li key={link.name}>
                <motion.a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={reduce ? undefined : { y: -2 }}
                  className="group flex min-h-[5.5rem] items-center justify-between gap-4 rounded-sm border border-line bg-raised/50 px-5 py-4 transition-colors hover:border-signal hover:bg-raised"
                >
                  <span>
                    <span className="block font-serif text-2xl">{link.name}</span>
                    <span className="mt-1 block text-sm text-muted">{link.handle}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-[11px] tracking-[0.16em] text-muted uppercase">
                      {link.note}
                    </span>
                    <span
                      aria-hidden
                      className="mt-2 block text-lg transition-transform group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                  </span>
                </motion.a>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line bg-brand text-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase opacity-70">
                Customer care
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-none font-medium sm:text-5xl">
                Before you order.
              </h2>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2">
              <li>
                <h3 className="text-xs font-medium tracking-[0.18em] uppercase opacity-70">
                  Payment
                </h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">
                  Pay when the order arrives, or transfer with InstaPay and send
                  a photo of the transfer so it can be checked.
                </p>
              </li>
              <li>
                <h3 className="text-xs font-medium tracking-[0.18em] uppercase opacity-70">
                  Shipping
                </h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">
                  Free inside Tanta. 100 EGP to other areas. Pick your delivery
                  area at checkout so the total is correct before you confirm.
                </p>
              </li>
              <li>
                <h3 className="text-xs font-medium tracking-[0.18em] uppercase opacity-70">
                  What you see
                </h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">
                  Colour, size, shipping, and the total are all shown before an
                  order is confirmed.
                </p>
              </li>
              <li>
                <h3 className="text-xs font-medium tracking-[0.18em] uppercase opacity-70">
                  Exchanges
                </h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">
                  The exchange and return policy is being updated. Sizes
                  currently run M, L, and XL.
                </p>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-serif text-xl tracking-[0.22em]">CLOVR</p>
          <p className="text-sm text-muted">© 2026 CLOVR. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "dark") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M16.5 14.5A6.5 6.5 0 0 1 9.2 6.2 6.5 6.5 0 1 0 16.5 14.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
