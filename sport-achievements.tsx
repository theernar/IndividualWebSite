import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/portfolio/i18n";
import { Reveal, Eyebrow } from "@/components/portfolio/Reveal";
import { SportGallery } from "@/components/portfolio/SportGallery";
import { dict, raceResults } from "@/content/site";

export const Route = createFileRoute("/sport-achievements")({
  head: () => ({ meta: [
    { title: "Sport Achievements — Ernar Abdizhaleluly" },
    { name: "description", content: dict.en.sport.intro },
    { property: "og:title", content: "Sport Achievements — Ernar Abdizhaleluly" },
    { property: "og:description", content: dict.en.sport.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SportAchievements,
});

function SportAchievements() {
  const { t, lang } = useLang();
  const s = t.sport;
  return (
    <main key={lang} className="lang-fade pt-28 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Button asChild variant="link" className="h-auto rounded-none p-0 font-mono text-xs text-muted-foreground"><Link to="/"><ArrowLeft />{s.back}</Link></Button>
        <h1 className="mt-8 max-w-5xl break-words text-5xl font-extrabold leading-tight md:text-7xl lg:text-8xl">{s.title}</h1>
        <h2 className="mt-8 text-2xl font-semibold md:text-3xl">{s.yearTitle}</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{s.intro}</p>
        <dl className="mt-12 grid border-y border-border sm:grid-cols-3">
          {[[s.races, String(raceResults.length)], [s.tenK, raceResults[6]?.finishTime], [s.half, raceResults[4]?.finishTime]].map(([label, value]) => (
            <div key={label} className="border-b border-border py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 sm:first:pl-0 sm:last:border-r-0">
              <dt className="font-mono text-xs uppercase text-muted-foreground">{label}</dt><dd className="mt-3 text-4xl font-extrabold">{value}<span className="ml-3 inline-block h-2 w-2 bg-accent" /></dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-14 py-16 lg:grid-cols-12 lg:gap-16 md:py-24">
          <section className="min-w-0 lg:col-span-7">
            <Eyebrow n="01">{s.title}</Eyebrow>
            <h2 className="mb-12 mt-6 text-3xl font-bold md:text-4xl">{s.timeline}</h2>
            <ol>
              {raceResults.map((race, i) => (
                <Reveal as="li" key={race.date} className="relative border-l border-border pb-12 pl-6 last:pb-0 md:pl-10">
                  <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] bg-accent outline outline-1 outline-foreground" />
                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground"><span>{String(i + 1).padStart(2, "0")}</span><time dateTime={race.date}>{s.dates[i]}</time></div>
                  <h3 className="mt-3 text-2xl font-bold md:text-3xl">{race.name}</h3>
                  <dl className="mt-6 grid grid-cols-2 gap-6 border-y border-border py-5">
                    <div><dt className="font-mono text-xs text-muted-foreground">{s.distance}</dt><dd className="mt-2 text-xl font-semibold">{race.distanceKm} {s.km}</dd></div>
                    <div><dt className="font-mono text-xs text-muted-foreground">{s.finish}</dt><dd className="mt-2 font-mono text-xl font-semibold">{race.finishTime}</dd></div>
                  </dl>
                  {s.notes[i] && <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{s.notes[i]}</p>}
                </Reveal>
              ))}
            </ol>
          </section>
          <section className="min-w-0 lg:col-span-5">
            <Eyebrow n="02">{s.gallery}</Eyebrow>
            <h2 className="mb-8 mt-6 text-3xl font-bold md:text-4xl">{s.gallery}</h2>
            <SportGallery />
          </section>
        </div>
      </div>
      <footer className="border-t border-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 py-8 md:px-10">
          <Button asChild variant="link" className="h-auto rounded-none p-0 text-ink-foreground"><Link to="/"><ArrowLeft />{s.back}</Link></Button>
          <Button asChild variant="link" className="h-auto rounded-none p-0 text-ink-foreground"><Link to="/" hash="contact">{s.contact}<ArrowUpRight /></Link></Button>
        </div>
      </footer>
    </main>
  );
}