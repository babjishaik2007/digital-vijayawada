import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Digital Marketing Services in Vijayawada | Digital Vijayawada" },
      { name: "description", content: "SEO, Google Ads, social media, websites, branding, video and more — every digital marketing service under one roof in Vijayawada." },
      { property: "og:title", content: "Digital Marketing Services | Digital Vijayawada" },
      { property: "og:description", content: "Every digital marketing service your business needs, in Vijayawada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <div>
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">Our services</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-tight md:text-6xl">Everything your brand needs to win online.</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-foreground/70">{SERVICES.length} services, one team, one monthly report. Pick one or let us build a complete growth plan.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-px bg-border px-0 py-0 sm:grid-cols-2 lg:grid-cols-3 my-16 border border-border">
        {SERVICES.map((s, i) => (
          <article key={s.title} className="group bg-background p-8 transition-colors hover:bg-secondary">
            <div className="flex items-center justify-between">
              <s.icon className="h-8 w-8 text-primary" />
              <span className="font-display text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h2 className="mt-6 font-display text-xl font-semibold">{s.title}</h2>
            <p className="mt-3 text-muted-foreground">{s.desc}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-20 text-center">
        <Link to="/contact" className="inline-flex rounded-full bg-primary px-8 py-4 font-display font-semibold text-primary-foreground hover:opacity-90">Get a free marketing audit</Link>
      </section>
    </div>
  );
}
