import CurrentYear from "@/components/CurrentYear";
import Nav from "@/components/Nav";
import Section from "@/components/Section";
import { site } from "@/content/site";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`h-4 w-4 ${className}`}
      aria-hidden
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <main id="top" className="flex-1">
        {/* ── Hero ───────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-20 pt-32">
            {site.available && (
              <p className="rise mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for new projects
              </p>
            )}

            <p className="rise font-mono text-sm text-muted" style={{ animationDelay: "60ms" }}>
              {site.name} — {site.role}
            </p>

            <h1
              className="rise mt-4 max-w-5xl font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl md:text-8xl"
              style={{ animationDelay: "120ms" }}
            >
              {site.headline.split(" ").slice(0, -1).join(" ")}{" "}
              <em className="text-accent">{site.headline.split(" ").at(-1)}</em>
            </h1>

            <div
              className="rise mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
              style={{ animationDelay: "200ms" }}
            >
              <p className="max-w-md text-lg leading-relaxed text-muted">{site.intro}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent"
                >
                  View my work
                  <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-foreground"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── About ──────────────────────────────────────── */}
        <Section id="about" index="01" title="About">
          <div className="grid gap-16 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6 text-lg leading-relaxed text-muted">
              {site.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="font-mono text-sm">Based in {site.location}</p>
            </div>

            <dl className="grid grid-cols-3 gap-px self-start overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-1">
              {site.stats.map((s) => (
                <div key={s.label} className="flex flex-col bg-background p-6">
                  <dt className="order-2 text-sm text-muted">{s.label}</dt>
                  <dd className="font-display text-4xl md:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-20 grid gap-10 md:grid-cols-3">
            {site.skills.map((g) => (
              <div key={g.group}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
                  {g.group}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-3 py-1.5 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Work ───────────────────────────────────────── */}
        <Section id="work" index="02" title="Selected work">
          <div className="grid gap-6 md:grid-cols-2">
            {site.projects.map((p, i) => (
              <a
                key={i}
                href={p.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-muted"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.accent}`}
                >
                  {/* Replace with <Image src="/work/..." /> once you have screenshots */}
                  <span className="absolute inset-0 flex items-center justify-center font-display text-7xl text-foreground/20 transition-transform duration-500 group-hover:scale-105">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between font-mono text-xs text-muted">
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-3 flex items-center justify-between font-display text-3xl">
                    {p.title}
                    <Arrow className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-background px-3 py-1 font-mono text-xs text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* ── Experience ─────────────────────────────────── */}
        <Section id="experience" index="03" title="Experience">
          <ol className="divide-y divide-line border-y border-line">
            {site.experience.map((job, i) => (
              <li
                key={i}
                className="grid gap-2 py-8 md:grid-cols-[12rem_1fr_1.4fr] md:gap-8"
              >
                <span className="font-mono text-sm text-muted">{job.period}</span>
                <div>
                  <h3 className="text-lg font-medium">{job.role}</h3>
                  <p className="text-muted">{job.company}</p>
                </div>
                <p className="leading-relaxed text-muted">{job.summary}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── Contact ────────────────────────────────────── */}
        <Section id="contact" index="04" title="Contact">
          <div className="rounded-3xl border border-line bg-surface p-8 md:p-16">
            <p className="font-mono text-sm text-muted">Have a project in mind?</p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-4 inline-flex flex-wrap items-center gap-4 font-display text-4xl tracking-tight transition-colors hover:text-accent sm:text-6xl md:text-7xl"
            >
              Let&apos;s work <em>together</em>
              <Arrow className="h-10 w-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:h-14 md:w-14" />
            </a>
            <p className="mt-6 text-muted">{site.email}</p>

            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {s.label}
                    <Arrow className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
          <p>
            © <CurrentYear /> {site.name}
          </p>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
