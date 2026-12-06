import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { contacts } from "@/content/site";
import { useLang } from "./i18n";
import { Reveal, Eyebrow } from "./Reveal";
import { HeroVisual, ProjectVisual } from "./Visuals";
import { cn } from "@/lib/utils";

const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("mx-auto max-w-[1440px] px-5 md:px-10", className)}>{children}</div>
);

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <Container className="relative">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="flex items-center gap-3">
            <span className="relative flex h-2 w-2"><span className="pulse-ring absolute inset-0 rounded-full bg-accent" /><span className="relative h-2 w-2 rounded-full bg-foreground" /></span>
            {t.hero.status}
          </span>
          <span>{t.hero.direction}</span>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <h1 className="text-[clamp(2.75rem,8.4vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] lg:col-span-9">
            {t.hero.headline.map((l, i) => (
              <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span className="line-in" style={{ animationDelay: `${i * 110}ms` }}>
                  {i === 2 ? <span className="relative">{l}<span className="absolute -bottom-1 left-0 -z-10 h-[0.32em] w-full bg-accent" /></span> : i === 3 ? <span className="font-light italic text-muted-foreground">{l}</span> : l}
                </span>
              </span>
            ))}
          </h1>
          <div className="hidden aspect-square self-end text-foreground lg:col-span-3 lg:block"><HeroVisual /></div>
        </div>
        <div className="mt-14 grid gap-10 border-t border-border pt-8 md:grid-cols-12">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:col-span-5 md:text-xl">{t.hero.sub}</p>
          <dl className="grid grid-cols-2 gap-6 text-sm md:col-span-4">
            <div className="col-span-2"><dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.hero.labels.name}</dt><dd className="mt-1 font-semibold tracking-wide">ERNAR ABDIZHALELULY</dd></div>
            <div><dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.hero.labels.based}</dt><dd className="mt-1 font-medium">{t.hero.location}</dd></div>
            <div><dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.hero.labels.focus}</dt><dd className="mt-1 font-medium">{t.hero.direction}</dd></div>
          </dl>
          <div className="flex flex-col gap-3 md:col-span-3 md:items-end">
            <a href="#projects" className="group inline-flex items-center justify-between gap-6 bg-foreground px-6 py-4 text-sm font-semibold text-background transition-colors hover:bg-accent hover:text-accent-foreground md:w-64">
              {t.hero.cta}<ArrowDownRight className="h-4 w-4 transition-transform group-hover:rotate-[-45deg]" />
            </a>
            <a href="#contact" className="group inline-flex items-center justify-between gap-6 border border-foreground px-6 py-4 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background md:w-64">
              {t.hero.cta2}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </Container>
      <div className="mt-20 overflow-hidden border-y border-border bg-foreground py-4 text-background" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap text-2xl font-semibold tracking-tight md:text-3xl">
          {Array.from({ length: 2 }).flatMap((_, k) => [t.hero.positioning, "✦", t.hero.positioning, "✦"].map((x, j) => <span key={`${k}-${j}`} className={x === "✦" ? "text-accent" : ""}>{x}</span>))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about" className="scroll-mt-16 py-24 md:py-36">
      <Container>
        <Eyebrow n="01">{a.eyebrow}</Eyebrow>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><h2 className="text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">{a.title}</h2></Reveal>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-6 lg:col-start-7 md:text-xl">
            {a.body.map((p, i) => <Reveal key={i} delay={i * 100}><p className={i === 0 ? "text-foreground" : "text-muted-foreground"}>{p}</p></Reveal>)}
          </div>
        </div>
        <div className="mt-20 grid border-t border-border md:grid-cols-3">
          {a.focus.map((f, i) => (
            <Reveal key={i} delay={i * 120} className="group relative border-b border-border py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <span className="font-mono text-sm text-muted-foreground">0{i + 1} —</span>
              <h3 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">{f.t}</h3>
              <p className="mt-4 max-w-xs text-muted-foreground">{f.d}</p>
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-accent transition-all duration-700 group-hover:w-full md:left-8 md:group-first:left-0" />
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {[[a.directionsTitle, a.directions], [a.strengthsTitle, a.strengths], [a.languagesTitle, a.languages]].map(([title, list], i) => (
            <Reveal key={i} delay={i * 100}>
              <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{title as string}</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(list as string[]).map((x) => <li key={x} className="border border-border px-3 py-1.5 text-sm transition-colors hover:border-foreground">{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Experience() {
  const { t } = useLang();
  const e = t.experience;
  return (
    <section id="experience" className="scroll-mt-16 bg-ink py-24 text-ink-foreground md:py-36">
      <Container>
        <Eyebrow n="02" dark>{e.eyebrow}</Eyebrow>
        <Reveal><h2 className="mt-10 max-w-4xl text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">{e.title}</h2></Reveal>
        <ol className="mt-20">
          {e.items.map((it, i) => (
            <Reveal as="li" key={i} className="group grid md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
              <div className="pb-2 font-mono text-xs uppercase tracking-widest text-ink-muted md:pr-10 md:pt-2 md:text-right">{it.period}</div>
              <div className="relative border-l border-ink-line pb-14 pl-8 md:pl-14">
                <span className={cn("absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-ink-foreground transition-colors group-hover:bg-accent", i === 0 ? "bg-accent" : "bg-ink")} />
                <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{it.org}</h3>
                <p className="mt-1 text-ink-muted">{it.role}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {it.points.map((p) => <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink-foreground/85"><span className="mt-2 h-px w-3 shrink-0 bg-accent" />{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Projects() {
  const { t } = useLang();
  const p = t.projects;
  return (
    <section id="projects" className="scroll-mt-16 py-24 md:py-36">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Eyebrow n="03">{p.eyebrow}</Eyebrow><Reveal><h2 className="mt-10 text-5xl font-extrabold tracking-[-0.04em] md:text-8xl">{p.title}</h2></Reveal></div>
          <span className="font-mono text-sm text-muted-foreground">(0{p.items.length})</span>
        </div>
        <div className="mt-16 space-y-6 md:space-y-10">
          {p.items.map((it, i) => (
            <Reveal as="article" key={it.name} className="group grid overflow-hidden border border-border bg-card transition-colors hover:border-foreground lg:grid-cols-12">
              <div className={cn("relative aspect-[16/10] overflow-hidden bg-ink text-ink-foreground lg:col-span-7 lg:aspect-auto lg:min-h-[460px]", i % 2 === 1 && "lg:order-2")}>
                <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"><ProjectVisual i={i} /></div>
                <span className="absolute left-5 top-5 font-mono text-xs text-ink-muted">PROJECT 0{i + 1}</span>
                {it.status && <span className="absolute right-5 top-5 flex items-center gap-2 bg-accent px-2.5 py-1 font-mono text-[11px] uppercase text-accent-foreground"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-foreground" />{it.status}</span>}
              </div>
              <div className="flex flex-col p-6 md:p-10 lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{it.category}</p>
                <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">{it.name}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{it.desc}</p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {it.role.length > 0 && <List title={p.role} items={it.role} />}
                  {it.achievements.length > 0 && <List title={p.achievements} items={it.achievements} accent />}
                </div>
                {it.tech.length > 0 && (
                  <div className="mt-auto pt-8">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{p.tech}</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">{it.tech.map((x) => <li key={x} className="bg-secondary px-2.5 py-1 font-mono text-xs">{x}</li>)}</ul>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function List({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{title}</h4>
      <ul className="mt-3 space-y-1.5 text-sm">
        {items.map((x) => <li key={x} className="flex gap-2"><span className={cn("mt-[7px] h-1.5 w-1.5 shrink-0", accent ? "bg-accent outline outline-1 outline-foreground" : "bg-foreground")} />{x}</li>)}
      </ul>
    </div>
  );
}

export function Achievements() {
  const { t } = useLang();
  const a = t.achievements;
  return (
    <section id="achievements" className="scroll-mt-16 bg-ink py-24 text-ink-foreground md:py-36">
      <Container>
        <Eyebrow n="04" dark>{a.eyebrow}</Eyebrow>
        <Reveal><h2 className="mt-10 text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">{a.title}</h2></Reveal>
        <div className="mt-16 grid border-t border-ink-line sm:grid-cols-2 lg:grid-cols-3">
          {a.items.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 100} className="group relative border-b border-ink-line p-6 transition-colors hover:bg-ink-foreground/[0.04] sm:border-r md:p-10 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0">
              <div className="flex items-start justify-between font-mono text-xs text-ink-muted"><span>0{i + 1}</span><ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" /></div>
              <div className="mt-10 text-7xl font-extrabold tracking-[-0.05em] transition-colors group-hover:text-accent md:text-8xl">{it.big}</div>
              <h3 className="mt-6 text-xl font-semibold">{it.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Education() {
  const { t } = useLang();
  const e = t.education;
  return (
    <section id="education" className="scroll-mt-16 py-24 md:py-36">
      <Container>
        <Eyebrow n="05">{e.eyebrow}</Eyebrow>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">{e.title}</h2>
            <div className="mt-10 border-l-2 border-accent pl-5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{e.current}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{e.school}</p>
            </div>
          </Reveal>
          <div className="grid gap-12 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{e.interestsTitle}</h3>
              <ul className="mt-4">{e.interests.map((x, i) => <li key={x} className="flex justify-between border-b border-border py-3 font-medium"><span>{x}</span><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></li>)}</ul>
            </Reveal>
            <Reveal delay={120}>
              <div className="border-t border-border pt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{e.finished}</p>
                <h3 className="mt-3 text-2xl font-bold">{e.completedSchool}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{e.schoolLocation}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Philosophy() {
  const { t } = useLang();
  const p = t.philosophy;
  return (
    <section id="philosophy" className="border-t border-border bg-secondary py-24 md:py-36">
      <Container>
        <Eyebrow n="06">{p.eyebrow}</Eyebrow>
        <Reveal><h2 className="mt-10 max-w-5xl text-5xl font-extrabold tracking-[-0.04em] md:text-8xl">{p.title}</h2></Reveal>
        <Reveal delay={100}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{p.sub}</p></Reveal>
        <div className="mt-16 grid grid-cols-2 border-t border-foreground lg:grid-cols-4">
          {p.dims.map((d, i) => (
            <Reveal key={d} delay={i * 90} className="group border-b border-r border-border p-5 last:border-r-0 md:p-8 [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r">
              <div className="font-mono text-xs text-muted-foreground">{["I", "II", "III", "IV"][i]}</div>
              <div className="mt-10 h-1 w-full bg-border"><div className="h-full w-1/4 bg-foreground transition-all duration-700 group-hover:w-full group-hover:bg-accent" /></div>
              <h3 className="mt-5 text-lg font-semibold md:text-xl">{d}</h3>
            </Reveal>
          ))}
        </div>
        <Reveal as="figure" className="mx-auto mt-24 max-w-4xl text-center">
          <span className="font-serif text-7xl leading-none text-accent [text-shadow:0_0_1px_var(--foreground)]" aria-hidden="true">“</span>
          <blockquote lang="kk" className="text-3xl font-light italic leading-tight tracking-tight md:text-6xl">{p.quote}</blockquote>
          <figcaption className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">{p.quoteNote}</figcaption>
        </Reveal>
      </Container>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const channels = [
    { k: "email" as const, href: contacts.email ? `mailto:${contacts.email}` : "", label: contacts.email },
    { k: "linkedin" as const, href: contacts.linkedin, label: contacts.linkedin },
    { k: "github" as const, href: contacts.github, label: contacts.github },
    { k: "telegram" as const, href: contacts.telegram, label: contacts.telegram },
  ];
  const primary = channels.find((x) => x.href)?.href ?? "#channels";
  return (
    <section id="contact" className="scroll-mt-16 bg-ink text-ink-foreground">
      <Container className="py-24 md:py-36">
        <Eyebrow n="07" dark>{c.eyebrow}</Eyebrow>
        <Reveal><h2 className="mt-10 max-w-6xl text-[clamp(2.75rem,8vw,8rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">{c.title}</h2></Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-ink-muted md:text-xl">{c.sub}</p>
            <a href={primary} className="group mt-10 inline-flex items-center gap-4 bg-accent px-8 py-5 text-lg font-bold text-accent-foreground transition-transform hover:-translate-y-0.5">
              {c.cta}<ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
            </a>
          </Reveal>
          <ul id="channels" className="scroll-mt-24 lg:col-span-6 lg:col-start-7">
            {channels.map((ch) => (
              <li key={ch.k} className="border-b border-ink-line first:border-t">
                {ch.href ? (
                  <a href={ch.href} target={ch.k === "email" ? undefined : "_blank"} rel="noopener noreferrer" className="group flex min-w-0 flex-wrap items-center justify-between gap-3 py-6 transition-colors hover:text-accent">
                    <span className="text-2xl font-semibold md:text-3xl">{c.channels[ch.k]}</span>
                    <span className="flex min-w-0 max-w-full items-center gap-3 font-mono text-xs text-ink-muted"><span className="min-w-0 break-all">{ch.label}</span><ArrowUpRight className="h-4 w-4 shrink-0" /></span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between py-6">
                    <span className="text-2xl font-semibold text-ink-foreground/60 md:text-3xl">{c.channels[ch.k]}</span>
                    <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">{c.pending}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <footer className="border-t border-ink-line">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} Ernar Abdizhaleluly</span>
          <span>{c.footer}</span>
          <a href="#top" className="transition-colors hover:text-accent">{c.top} ↑</a>
        </Container>
      </footer>
    </section>
  );
}
