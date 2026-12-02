import Image from "next/image";

const work = [
  {
    role: "Head of Engineering",
    company: "Lomi",
    href: "https://heylomi.ai",
    period: "Nov 2025 — Present",
  },
  {
    role: "Lead Software Engineer",
    company: "Navigator Labs",
    href: "https://nav-labs.com",
    period: "Nov 2025 — Present",
  },
  {
    role: "Senior Software Engineer",
    company: "Liten Media",
    href: "https://liten.media",
    period: "Jan 2025 — Aug 2025",
  },
  {
    role: "Software Engineer",
    company: "Guideasy",
    href: "https://guideasy.com",
    period: "Nov 2023 — Dec 2024",
  },
  {
    role: "Freelance Software Engineer",
    company: "Fiverr",
    href: "https://www.fiverr.com",
    period: "May 2020 — Oct 2023",
  },
];

const links = [
  { label: "X", href: "https://x.com/nafisreza" },
  { label: "GitHub", href: "https://github.com/nafisreza" },
  { label: "LinkedIn", href: "https://linkedin.com/in/nafisreza" },
  { label: "Email", href: "mailto:nafisrezabd@gmail.com" },
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-neutral-100 underline decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-neutral-300"
    >
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <main>
      <header className="mb-12 flex items-center gap-4">
        <Image
          src="/avatar.jpg"
          alt="Nafis Reza"
          width={56}
          height={56}
          priority
          className="size-14 rounded-full object-cover grayscale"
        />
        <div>
          <h1 className="text-lg font-semibold text-neutral-100">Nafis Reza</h1>
          <p className="text-neutral-400">Head of Engineering at Lomi</p>
        </div>
      </header>

      <section className="space-y-5 leading-relaxed">
        <p>
          I&apos;m a software engineer and engineering leader from Dhaka. I run
          engineering at <A href="https://heylomi.ai">Lomi</A> and lead software
          development at <A href="https://nav-labs.com">Navigator Labs</A>,
          building AI-powered products end to end — from agent systems to the
          infrastructure they run on.
        </p>
        <p>
          Previously, I was leading engineering at{" "}
          <A href="https://liten.media">Liten Media</A>, a software agency in
          London, and an early engineer at{" "}
          <A href="https://guideasy.com">Guideasy</A>, a travel startup I helped
          take from zero to 50K+ monthly users across three countries.
        </p>
        <p>
          I taught myself to code in high school and have been shipping ever
          since. I care about simple systems, fast software, and open source —
          I&apos;ve contributed to{" "}
          <A href="https://github.com/php/web-php">php</A>,{" "}
          <A href="https://github.com/typehero/typehero">typehero</A>, and{" "}
          <A href="https://github.com/apache/amoro">apache</A>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-neutral-500">
          Work
        </h2>
        <ul className="space-y-3">
          {work.map((job) => (
            <li
              key={job.role + job.company}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <span>
                <span className="text-neutral-100">{job.role}</span>
                {job.company && (
                  <span className="text-neutral-400">
                    {" · "}
                    {job.href ? (
                      <A href={job.href}>{job.company}</A>
                    ) : (
                      job.company
                    )}
                  </span>
                )}
              </span>
              <span className="shrink-0 text-sm tabular-nums text-neutral-500 sm:text-[15px]">
                {job.period}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-neutral-500">
          Connect
        </h2>
        <p className="text-neutral-400">
          {links.map((link, i) => (
            <span key={link.label}>
              <A href={link.href}>{link.label}</A>
              {i < links.length - 1 && " · "}
            </span>
          ))}
        </p>
      </section>
    </main>
  );
}
