import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/components/portfolio/i18n";
import { Hero, About, Experience, Projects, Achievements, Education, Philosophy, Contact } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ernar Abdizhaleluly — Technology, Business & Innovation" },
      { name: "description", content: "Ernar Abdizhaleluly — IT enthusiast, entrepreneur and digital product builder from Almaty. Projects: AZA Market ERP, ToiAlem, TULGA IT, ORTA Team." },
      { property: "og:title", content: "Ernar Abdizhaleluly — Technology, Business & Innovation" },
      { property: "og:description", content: "Explore Ernar's technology projects, entrepreneurial journey, education and achievements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Page() {
  const { lang } = useLang();
  return (
    <>
      <main key={lang} className="lang-fade">
        <Hero /><About /><Experience /><Projects /><Achievements /><Education /><Philosophy /><Contact />
      </main>
    </>
  );
}

function Index() {
  return <Page />;
}
