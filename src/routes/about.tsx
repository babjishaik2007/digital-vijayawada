import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Digital Vijayawada" },
      { name: "description", content: "Digital Vijayawada is a local digital marketing agency helping businesses in Vijayawada grow online." },
      { property: "og:title", content: "About Digital Vijayawada" },
      { property: "og:description", content: "A local digital marketing agency built for Vijayawada businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const VALUES = [
  { t: "Local first", d: "We know Vijayawada's market, language and customers — your campaigns speak to them." },
  { t: "Results, not jargon", d: "Every rupee is tracked. You get clear reports on leads, calls and sales." },
  { t: "One team for everything", d: "SEO, ads, social, design and websites handled together, so nothing falls through the cracks." },
];

function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">About us</p>
      <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-tight md:text-6xl">A Vijayawada agency for businesses that want to grow.</h1>
      <p className="mt-8 max-w-3xl text-lg text-muted-foreground">Digital Vijayawada helps shops, clinics, schools, real-estate firms, restaurants and startups get found online and turn attention into customers. We combine search, social, paid ads and creative under one roof.</p>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.t} className="rounded-2xl border border-border p-8">
            <h2 className="font-display text-2xl font-semibold">{v.t}</h2>
            <p className="mt-3 text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </div>
      <Link to="/contact" className="mt-16 inline-flex rounded-full bg-primary px-8 py-4 font-display font-semibold text-primary-foreground hover:opacity-90">Work with us</Link>
    </div>
  );
}
