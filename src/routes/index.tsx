import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Partners } from "@/components/site/Partners";
import { Innovation } from "@/components/site/Innovation";
import { Technology } from "@/components/site/Technology";
import { Capabilities } from "@/components/site/Capabilities";
import { Impact } from "@/components/site/Impact";
import { Insights } from "@/components/site/Insights";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Helixa Biosciences — Programmable Biology Platform" },
      {
        name: "description",
        content:
          "Helixa pairs autonomous laboratories with generative protein models to design cell and gene therapies in weeks, not years.",
      },
      { property: "og:title", content: "Helixa Biosciences — Programmable Biology Platform" },
      {
        property: "og:description",
        content:
          "Autonomous labs and generative protein models, working as one continuous discovery pipeline.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <Partners />
      <Innovation />
      <Technology />
      <Capabilities />
      <Impact />
      <Insights />
      <FinalCta />
    </main>
  );
}
