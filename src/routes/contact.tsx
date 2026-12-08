import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE, SERVICES } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Digital Vijayawada" },
      { name: "description", content: `Call ${SITE.phone} or email ${SITE.email} for a free digital marketing consultation in Vijayawada.` },
      { property: "og:title", content: "Contact Digital Vijayawada" },
      { property: "og:description", content: "Get a free digital marketing consultation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry from website")}&body=${encodeURIComponent(body)}`;
  };
  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary";
  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 lg:grid-cols-2">
      <div>
        <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">Contact</p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-tight">Let's grow your business.</h1>
        <p className="mt-6 text-lg text-muted-foreground">Tell us about your goals and we'll get back within one working day with a free plan.</p>
        <ul className="mt-10 space-y-5 text-lg">
          <li><a href={SITE.phoneHref} className="flex items-center gap-4 hover:text-primary"><Phone className="h-6 w-6 text-primary" />{SITE.phone}</a></li>
          <li><a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-primary"><MessageCircle className="h-6 w-6 text-primary" />WhatsApp: {SITE.phone}</a></li>
          <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-4 break-all hover:text-primary"><Mail className="h-6 w-6 shrink-0 text-primary" />{SITE.email}</a></li>
          <li className="flex items-center gap-4"><MapPin className="h-6 w-6 text-primary" />{SITE.city}</li>
        </ul>
      </div>
      <form onSubmit={submit} className="space-y-4 rounded-3xl border border-border bg-secondary p-8">
        <label className="block"><span className="mb-1 block text-sm font-medium">Your name</span><input required className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium">Phone number</span><input required type="tel" className={input} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium">Service you need</span>
          <select className={input} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
            <option value="">Not sure yet</option>
            {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
        </label>
        <label className="block"><span className="mb-1 block text-sm font-medium">Message</span><textarea rows={4} className={input} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
        <button className="w-full rounded-full bg-primary px-6 py-4 font-display font-semibold text-primary-foreground hover:opacity-90">Send enquiry</button>
      </form>
    </div>
  );
}
