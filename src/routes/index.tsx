import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { SITE, SERVICES } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Digital Vijayawada | Digital Marketing Agency in Vijayawada" },
      { name: "description", content: "SEO, Google Ads, social media marketing, websites and branding for businesses in Vijayawada. Call 9848533345." },
      { property: "og:title", content: "Digital Vijayawada | Digital Marketing Agency" },
      { property: "og:description", content: "Grow your Vijayawada business online with SEO, ads, social and websites." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATS = [["16+", "Services"], ["360°", "Digital growth"], ["24h", "Response time"], ["100%", "Transparent reports"]];
const STEPS = [
  ["Audit", "We study your business, competitors and current online presence."],
  ["Plan", "A clear strategy with channels, budget and targets you agree on."],
  ["Launch", "Campaigns, content and websites go live — fast."],
  ["Grow", "We track, test and improve every month with honest reports."],
];

function Index() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
          <p className="inline-flex rounded-full border border-ink-foreground/20 px-4 py-1 text-sm">Digital marketing agency · {SITE.city}</p>
          <h1 className="mt-8 max-w-4xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Make Vijayawada <span className="text-primary">find you</span> online.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-ink-foreground/70">SEO, Google Ads, social media, websites and branding — everything your business needs to get more calls, leads and sales.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-display font-semibold text-primary-foreground hover:opacity-90">Get a free audit <ArrowRight className="h-5 w-5" /></Link>
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-4 font-display font-semibold hover:bg-ink-foreground/10"><Phone className="h-5 w-5" /> {SITE.phone}</a>
          </div>
          <dl className="mt-20 grid grid-cols-2 gap-8 border-t border-ink-foreground/15 pt-10 md:grid-cols-4">
            {STATS.map(([n, l]) => (
              <div key={l}><dt className="font-display text-4xl font-bold text-primary">{n}</dt><dd className="mt-1 text-ink-foreground/60">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-display text-4xl font-bold md:text-5xl">Every service a full digital agency offers.</h2>
          <Link to="/services" className="inline-flex items-center gap-2 font-display font-semibold text-primary">All services <ArrowRight className="h-5 w-5" /></Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border p-6 transition hover:-translate-y-1 hover:border-primary">
              <s.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{s.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="font-display text-4xl font-bold md:text-5xl">How we work</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="font-display text-5xl font-bold text-primary">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="rounded-3xl bg-primary p-10 text-primary-foreground md:p-16">
          <h2 className="max-w-3xl font-display text-4xl font-bold md:text-5xl">Ready to get more customers?</h2>
          <p className="mt-4 max-w-xl text-lg opacity-80">Call us or send a message — your first consultation is free.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="rounded-full bg-ink px-7 py-4 font-display font-semibold text-ink-foreground hover:opacity-90">Contact us</Link>
            <a href={SITE.phoneHref} className="rounded-full border border-primary-foreground/40 px-7 py-4 font-display font-semibold">Call {SITE.phone}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
