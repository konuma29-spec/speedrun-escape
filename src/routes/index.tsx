import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Eye, KeyRound, Timer } from "lucide-react";

import dungeonImage from "@/assets/speedrun-dungeon.png.asset.json";
import { Button } from "@/components/ui/button";

const GAME_URL = "https://speedrungame.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Speedrun — First-Person Block Escape Room" },
      {
        name: "description",
        content:
          "Find 12 eyes, crack the 6-letter word and escape the warm stone maze in Speedrun.",
      },
      { property: "og:title", content: "Speedrun — First-Person Block Escape Room" },
      {
        property: "og:description",
        content: "Find 12 eyes, crack the 6-letter word and escape the warm stone maze.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Eye,
    title: "Find 12 eyes",
    text: "Search every torchlit corner. Each eye takes you closer to the way out.",
  },
  {
    icon: KeyRound,
    title: "Crack the word",
    text: "Put the clues together and solve the 6-letter word that unlocks your escape.",
  },
  {
    icon: Timer,
    title: "Beat the clock",
    text: "Make your estimate, race through two rounds and chase a faster run.",
  },
];

function PlayButton({ label = "Play now" }: { label?: string }) {
  return (
    <Button
      asChild
      size="lg"
      className="h-14 border-b-4 border-primary-foreground/25 px-9 font-display text-lg uppercase shadow-[0_0_40px_color-mix(in_oklab,var(--primary)_35%,transparent)] transition-transform hover:-translate-y-0.5"
    >
      <a href={GAME_URL} target="_blank" rel="noreferrer">
        {label}
        <ArrowRight />
      </a>
    </Button>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden border-b border-border px-5 py-20 sm:px-8">
        <img
          src={dungeonImage.url}
          alt="Torchlit stone escape room with a chest and glowing portal"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--background)_15%,transparent)_0%,color-mix(in_oklab,var(--background)_68%,transparent)_58%,var(--background)_100%)]" />
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 font-display text-xs uppercase text-torch">
            First-person block escape room
          </p>
          <h1 className="font-display text-5xl leading-none sm:text-8xl lg:text-9xl">
            Speedrun
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-foreground/90 sm:text-xl">
            Wake up in a warm stone maze. Find the eyes, solve the word and escape before the clock
            gets the better of you.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <PlayButton />
            <p className="text-sm text-muted-foreground">Free to play in your browser</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 max-w-2xl">
          <p className="font-display text-xs uppercase text-portal">Your mission</p>
          <h2 className="mt-3 font-display text-3xl leading-tight sm:text-5xl">
            Two rounds. One way out.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="border border-border bg-card p-7 shadow-sm">
              <div className="mb-8 grid size-12 place-items-center border border-torch/40 bg-torch/10 text-torch">
                <Icon className="size-6" />
              </div>
              <h3 className="font-display text-xl">{title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">Ready for your run?</h2>
            <p className="mt-3 text-muted-foreground">Estimate · Run · Beat it</p>
          </div>
          <PlayButton label="Start playing" />
        </div>
      </section>

      <footer className="px-5 py-8 text-center font-display text-xs uppercase text-muted-foreground">
        Speedrun · Warm stone maze
      </footer>
    </main>
  );
}
