import SupportChat from "@/components/SupportChat";
import { CONTACT } from "@/lib/knowledge";

const FEATURES = [
  {
    title: "Answers in seconds",
    description:
      "Grounded in Talent Bridging's real services and pricing — no made-up numbers.",
    icon: <BoltIcon />,
  },
  {
    title: "A real person, not a dead end",
    description:
      "Ask for a human anytime, or let two missed questions hand you to a specialist automatically.",
    icon: <HeadsetIcon />,
  },
  {
    title: "A clean handoff, every time",
    description:
      "Your name, email, and question become a ticket summary the team can act on.",
    icon: <TicketIcon />,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center justify-between px-5">
          <a
            href={CONTACT.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Talent Bridging website"
            className="focus-ring flex items-center gap-2.5 rounded-[10px]"
          >
            <LogoMark />
            <span className="font-display text-[18px] font-bold tracking-[-0.01em] text-navy sm:text-[19px]">
              Talent <span className="text-accent">Bridging</span>
            </span>
          </a>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 text-[12px] font-medium text-slate md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Support demo · always online
            </span>
            <a
              href={CONTACT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-navy px-4 text-[12.5px] font-medium text-white transition-colors hover:bg-navy-soft sm:px-5 sm:text-[13px]"
            >
              <span className="hidden sm:inline">Visit talentbridging.com</span>
              <span className="sm:hidden">Visit site</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative flex-1 overflow-hidden">
        {/* Decorative accent circles — opacity 0.20–0.30 per the brand system */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none"
        >
          <div className="absolute -right-28 -top-32 h-[430px] w-[430px] rounded-full bg-gradient-to-bl from-accent to-accent-deep opacity-20" />
          <div className="absolute -left-36 top-[460px] h-[320px] w-[320px] rounded-full bg-accent-soft opacity-20" />
          <div className="absolute bottom-[-150px] right-[16%] hidden h-[280px] w-[280px] rounded-full bg-navy-soft opacity-[0.06] lg:block" />
          <div className="absolute left-[43%] top-14 hidden h-6 w-6 rounded-full bg-accent opacity-30 lg:block" />
          <div className="absolute left-[47%] top-[70px] hidden h-2.5 w-2.5 rounded-full bg-accent-soft opacity-30 lg:block" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-8 sm:py-11 lg:py-14">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-9">
            {/* Hero copy */}
            <section className="lg:col-start-1 lg:row-start-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3.5 py-1.5 font-display text-[10.5px] font-semibold uppercase tracking-[1.3px] text-navy shadow-[0_1px_2px_rgba(28,35,75,0.04)]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Talent Bridging Support
              </span>

              <h1 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.015em] text-navy sm:text-[44px] lg:text-[52px]">
                Outsource simplified.
                <br className="hidden sm:block" />{" "}
                <span className="relative inline-block text-accent">
                  Support that feels human.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 10"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-2 w-full text-accent/40"
                  >
                    <path
                      d="M2 7c40-5 100-6 196-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-ink sm:text-[16.5px]">
                Have a question about hiring remote talent, pricing, or getting
                started? Chat with our WhatsApp-style assistant for quick,
                grounded answers — and get handed to a real specialist the
                moment you need one.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] font-medium text-slate">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Replies in seconds
                </span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>5 common topics covered</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>Human handoff built in</span>
              </div>
            </section>

            {/* WhatsApp-style chat */}
            <section
              aria-label="Support chat demo"
              className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
            >
              <SupportChat />
            </section>

            {/* Supporting details */}
            <section className="space-y-6 lg:col-start-1 lg:row-start-2">
              <ul className="space-y-3.5">
                {FEATURES.map((feature) => (
                  <li key={feature.title} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-white text-slate shadow-[0_1px_3px_rgba(28,35,75,0.08)] ring-1 ring-navy/5"
                    >
                      {feature.icon}
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-semibold leading-snug text-navy">
                        {feature.title}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-[1.65] text-ink">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-[20px] border border-line/70 bg-white p-5">
                <p className="font-display text-[10.5px] font-semibold uppercase tracking-[1.3px] text-navy">
                  Prefer to talk directly?
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.7] text-ink">
                  Our team is happy to help with quotes, consultations, or
                  anything the assistant can&apos;t answer.
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] font-medium">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-[6px] text-navy underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    <MailIcon />
                    {CONTACT.email}
                  </a>
                  <a
                    href={CONTACT.phoneHref}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-[6px] text-navy underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    <PhoneIcon />
                    {CONTACT.phone}
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-line/70 bg-white/70 py-5">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-1 px-5 text-center text-[11.5px] leading-relaxed text-slate sm:flex-row sm:justify-between sm:text-left">
          <p>Prototype demo for Talent Bridging · Simulated AI assistant</p>
          <p>Not affiliated with WhatsApp · Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

function LogoMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#1C234B" />
      <circle cx="20" cy="10.5" r="3" fill="#E76B32" />
      <path
        d="M8.5 24.5c0-8 23-8 23 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9 26h22M14 26v5M20 23.5V31M26 26v5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="2.5" y="13" width="4.5" height="6" rx="2" />
      <rect x="17" y="13" width="4.5" height="6" rx="2" />
      <path d="M19.25 19a4 4 0 0 1-4 3H13" />
    </svg>
  );
}

function TicketIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z" />
      <path d="M14 6v12" strokeDasharray="2 2.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M5 3h3.5l1.7 4.3-2.2 1.5a12.5 12.5 0 0 0 5.7 5.7l1.5-2.2L19.5 14V17a2 2 0 0 1-2.2 2A15 15 0 0 1 5 6.7 2 2 0 0 1 5 3Z" />
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
