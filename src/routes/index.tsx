import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Palette,
  Printer,
  Clapperboard,
  Zap,
  BadgeCheck,
  Wallet,
  HeartHandshake,
  MapPin,
  Mail,
  Phone,
  X,
  Quote,
  ArrowRight,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_SECONDARY, WHATSAPP_LINK } from "@/lib/contact";
import heroImg from "@/assets/hero-melahel.jpg";
import workBranding from "@/assets/work-branding.jpg";
import workTextile from "@/assets/work-textile.jpg";
import workObjets from "@/assets/work-objets.jpg";
import workMotion from "@/assets/work-motion.jpg";
import workAffiche from "@/assets/work-affiche.jpg";
import workBache from "@/assets/work-bache.jpg";
import workPackaging from "@/assets/work-packaging.jpg";
import teamImg from "@/assets/team.jpg";
import logoAsset from "@/assets/melahel-logo.png.asset.json";
import cadrePhotoAsset from "@/assets/cadre-photo-sublimation.png.asset.json";
import mosaiquePrintAsset from "@/assets/services-print-croix.png.asset.json";
import tiragesPhotoAsset from "@/assets/tirages-photo-toile.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MELAHEL SERVICE — Graphisme, Sérigraphie & Infographie à Lomé" },
      {
        name: "description",
        content:
          "Agence créative à Lomé, Togo : logo, identité visuelle, sérigraphie textile, objets publicitaires, motion design et montage vidéo. Votre image, notre expertise.",
      },
      { property: "og:title", content: "MELAHEL SERVICE — Votre image, notre expertise" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content:
          "Graphisme, sérigraphie et infographie premium à Lomé, Togo. Demandez votre devis en quelques minutes.",
      },
    ],
  }),
  component: Index,
});

const services = [
  {
    icon: Palette,
    title: "Graphisme",
    text: "Une identité forte, pensée pour marquer les esprits.",
    items: [
      "Logo",
      "Identité visuelle",
      "Charte graphique",
      "Affiches",
      "Flyers",
      "Packaging",
    ],
  },
  {
    icon: Printer,
    title: "Sérigraphie",
    text: "Une impression nette et durable sur tous vos supports.",
    items: [
      "Impression textile",
      "Gobelets",
      "Casquettes",
      "Bâches",
      "Marquage publicitaire",
      "Objets promo",
    ],
  },
  {
    icon: Clapperboard,
    title: "Infographie",
    text: "Du mouvement pour capter l'attention en ligne.",
    items: [
      "Motion design",
      "Animation 2D/3D",
      "Visuels réseaux sociaux",
      "Montage vidéo",
    ],
  },
];

const categories = ["Tous", "Graphisme", "Sérigraphie", "Infographie"] as const;

const projects = [
  {
    src: mosaiquePrintAsset.url,
    title: "Mosaïque Print « Tous vos supports »",
    cat: "Graphisme",
  },
  { src: workBranding, title: "Identité visuelle premium", cat: "Graphisme" },
  { src: workAffiche, title: "Affiches & flyers événementiels", cat: "Graphisme" },
  { src: workPackaging, title: "Packaging dorure à chaud", cat: "Graphisme" },
  { src: workTextile, title: "Sérigraphie textile", cat: "Sérigraphie" },
  { src: workObjets, title: "Gobelets & casquettes marqués", cat: "Sérigraphie" },
  { src: workBache, title: "Bâche & marquage publicitaire", cat: "Sérigraphie" },
  {
    src: cadrePhotoAsset.url,
    title: "Cadre photo sublimation « Éclat d'Or »",
    cat: "Sérigraphie",
  },
  {
    src: tiragesPhotoAsset.url,
    title: "Tirages photo sur toile « Souvenirs d'Or »",
    cat: "Sérigraphie",
  },
  { src: workMotion, title: "Motion design 3D", cat: "Infographie" },
  { src: heroImg, title: "Direction artistique", cat: "Infographie" },
];

const advantages = [
  { icon: Zap, title: "Rapidité", text: "Des délais tenus, des livraisons express quand l'urgence l'exige." },
  { icon: BadgeCheck, title: "Qualité", text: "Finitions soignées et contrôle rigoureux avant chaque livraison." },
  { icon: Wallet, title: "Prix justes", text: "Des tarifs clairs, adaptés aux TPE, PME et grandes structures." },
  { icon: HeartHandshake, title: "Accompagnement", text: "Un interlocuteur dédié, du premier croquis à l'impression finale." },
];

const testimonials = [
  {
    name: "Kodjo A.",
    role: "Restaurant Le Baobab, Lomé",
    text: "Logo, menus et bâche livrés en une semaine. Notre image a complètement changé de niveau.",
  },
  {
    name: "Aïcha M.",
    role: "Marque de mode Zamé",
    text: "La sérigraphie sur nos t-shirts est impeccable, même après plusieurs lavages. Équipe très pro.",
  },
  {
    name: "Serge D.",
    role: "ONG Horizon Togo",
    text: "Ils ont géré nos visuels réseaux sociaux et une animation 2D. Résultat créatif et sérieux.",
  },
];

function Index() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("Tous");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  const filtered = useMemo(
    () => projects.filter((p) => filter === "Tous" || p.cat === filter),
    [filter],
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Nom: ${data.get("name")}\nEmail: ${data.get("email")}\nTéléphone: ${data.get("phone")}\nService: ${data.get("service")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Demande de devis — MELAHEL SERVICE")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <WhatsAppButton />

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#hero" className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt="Logo MELAHEL SERVICE"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-sm font-extrabold tracking-[0.25em]">
              MELAHEL<span className="text-gold"> SERVICE</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#services" className="transition-colors hover:text-gold">Services</a>
            <a href="#portfolio" className="transition-colors hover:text-gold">Portfolio</a>
            <a href="#apropos" className="transition-colors hover:text-gold">À propos</a>
            <a href="#contact" className="transition-colors hover:text-gold">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-sm border border-gold px-4 py-2 text-xs font-medium tracking-wide text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
          >
            Devis
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Univers créatif turquoise et corail de MELAHEL SERVICE"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/70 via-background/80 to-background" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-20">
          <Reveal>
            <p className="text-xs tracking-[0.4em] text-gold">AGENCE CRÉATIVE · LOMÉ, TOGO</p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] font-extrabold sm:text-7xl lg:text-8xl">
              MELAHEL
              <br />
              <span className="text-gold-gradient">SERVICE</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Votre image, notre expertise. Graphisme, sérigraphie et infographie
              au service des marques qui veulent être vues.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm surface-gold px-7 py-4 text-sm font-semibold tracking-wide transition-transform hover:-translate-y-0.5"
              >
                Demander un devis <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-7 py-4 text-sm font-semibold tracking-wide transition-colors hover:border-gold hover:text-gold"
              >
                Nos réalisations
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <p className="text-xs tracking-[0.35em] text-gold">NOS SERVICES</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Trois expertises, une exigence</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <article className="group h-full rounded-sm border border-border bg-card p-8 transition-colors hover:border-gold">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-sm border border-gold/40 text-gold transition-colors group-hover:surface-gold">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-px w-4 bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-xs tracking-[0.35em] text-gold">PORTFOLIO</p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Nos réalisations</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={
                    filter === c
                      ? "rounded-sm surface-gold px-5 py-2 text-xs font-semibold tracking-wide"
                      : "rounded-sm border border-border px-5 py-2 text-xs font-semibold tracking-wide text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 100}>
                <button
                  onClick={() => setLightbox(projects.indexOf(p))}
                  className="group relative block w-full overflow-hidden rounded-sm border border-border"
                >
                  <img
                    src={p.src}
                    alt={p.title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-background/95 to-transparent p-5 text-left">
                    <span className="text-[10px] tracking-[0.3em] text-gold">
                      {p.cat.toUpperCase()}
                    </span>
                    <span className="mt-1 font-display font-bold">{p.title}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <p className="text-xs tracking-[0.35em] text-gold">POURQUOI NOUS CHOISIR</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">La confiance, en quatre points</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => (
            <Reveal key={a.title} delay={i * 100}>
              <div className="h-full border-t border-gold/40 pt-6">
                <a.icon className="h-6 w-6 text-gold" />
                <h3 className="mt-4 text-xl font-bold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <img
              src={teamImg}
              alt="L'équipe MELAHEL SERVICE au travail dans son studio"
              loading="lazy"
              width={1280}
              height={960}
              className="w-full rounded-sm border border-border object-cover"
            />
          </Reveal>
          <Reveal delay={150}>
            <p className="text-xs tracking-[0.35em] text-gold">À PROPOS</p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Une équipe passionnée par le visuel
            </h2>
            <p className="mt-6 text-muted-foreground">
              MELAHEL SERVICE réunit des graphistes, sérigraphes et motion designers
              basés à Lomé. Nous concevons des identités qui durent et nous les
              imprimons nous-mêmes, du t-shirt à la bâche grand format.
            </p>
            <p className="mt-4 text-muted-foreground">
              Sérieux dans la méthode, créatifs dans l'exécution : chaque projet est
              traité comme une vitrine de votre marque.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { k: "250+", v: "Projets livrés" },
                { k: "5 ans", v: "D'expérience" },
                { k: "98%", v: "Clients satisfaits" },
              ].map((s) => (
                <div key={s.k}>
                  <p className="font-display text-3xl font-extrabold text-gold">{s.k}</p>
                  <p className="mt-1 text-xs tracking-wide text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Témoignages */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <p className="text-xs tracking-[0.35em] text-gold">TÉMOIGNAGES</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Ils nous font confiance</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="h-full rounded-sm border border-border bg-card p-8">
                <Quote className="h-6 w-6 text-gold" />
                <blockquote className="mt-4 text-sm text-muted-foreground">“{t.text}”</blockquote>
                <figcaption className="mt-6">
                  <p className="font-display font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.35em] text-gold">CONTACT</p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Parlons de votre projet</h2>
            <div className="mt-8 space-y-4 text-sm">
              <p className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-gold" /> {ADDRESS}
              </p>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-gold">
                <Mail className="h-5 w-5 text-gold" /> {EMAIL}
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-gold">
                <Phone className="h-5 w-5 text-gold" /> {PHONE_DISPLAY} — WhatsApp
              </a>
              <a href={`tel:${PHONE_SECONDARY.replace(/\s/g, "")}`} className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-gold">
                <Phone className="h-5 w-5 text-gold" /> {PHONE_SECONDARY}
              </a>
            </div>
            <div className="mt-8 overflow-hidden rounded-sm border border-border">
              <iframe
                title="Localisation de MELAHEL SERVICE à Lomé, Togo"
                src="https://www.google.com/maps?q=Lom%C3%A9%2C%20Togo&output=embed"
                loading="lazy"
                className="h-64 w-full"
              />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form onSubmit={handleSubmit} className="rounded-sm border border-border bg-card p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required placeholder="Nom complet" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold" />
                <input name="email" type="email" required placeholder="Email" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold" />
                <input name="phone" placeholder="Téléphone" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold" />
                <select name="service" className="rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold">
                  <option>Graphisme</option>
                  <option>Sérigraphie</option>
                  <option>Infographie</option>
                  <option>Autre</option>
                </select>
              </div>
              <textarea name="message" required rows={5} placeholder="Décrivez votre projet…" className="mt-4 w-full rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold" />
              <button type="submit" className="mt-6 w-full rounded-sm surface-gold px-6 py-4 text-sm font-semibold tracking-wide transition-transform hover:-translate-y-0.5">
                Envoyer ma demande
              </button>
              {sent && (
                <p className="mt-4 text-center text-xs text-gold">
                  Votre logiciel de messagerie s'ouvre avec votre demande pré-remplie.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 text-center">
          <img
            src={logoAsset.url}
            alt="Logo MELAHEL SERVICE"
            loading="lazy"
            width={72}
            height={72}
            className="h-16 w-16 object-contain"
          />
          <p className="font-display text-sm font-extrabold tracking-[0.25em]">
            MELAHEL<span className="text-gold"> SERVICE</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Votre image, notre expertise · {ADDRESS}
          </p>
          <p className="text-xs text-muted-foreground">
            Site conçu par{" "}
            <a
              href="https://lovable.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition-opacity hover:opacity-80"
            >
              Lovable
            </a>
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      {lightbox !== null && projects[lightbox] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-5"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
            className="absolute right-5 top-5 text-gold"
          >
            <X className="h-7 w-7" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-3xl">
            <img
              src={projects[lightbox]!.src}
              alt={projects[lightbox]!.title}
              className="max-h-[75vh] w-full rounded-sm object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">
              {projects[lightbox]!.title}
            </figcaption>
          </figure>
        </div>
      )}

    </div>
  );
}
