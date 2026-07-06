import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Anchor,
  ArrowRight,
  CheckCircle2,
  HandCoins,
  MapPin,
  MessageCircle,
  Search,
  Send,
  Ship,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { listings, type Listing } from "@/data/listings";
import { ListingModal } from "@/components/ListingModal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Essex Marine — Classic & Project Boats for Sale" },
      {
        name: "description",
        content:
          "Hand-picked classic, vintage and project boats. Direct from the seller — inquire via Telegram for full details, photos, and viewing.",
      },
    ],
  }),
});

const TELEGRAM = "https://t.me/essex_jackson";

const valueProps = [
  {
    icon: ShieldCheck,
    title: "Honest condition reports",
    body: "Every boat is shown as it is — full photo sets, known issues disclosed up front. No surprises at pickup.",
  },
  {
    icon: HandCoins,
    title: "Direct from the seller",
    body: "No dealer markup, no middlemen. You're talking to the person who owns the boat — fair pricing, real answers.",
  },
  {
    icon: Truck,
    title: "Trailer & transport help",
    body: "Most listings include a road-ready trailer. We can connect you with vetted haulers for cross-country delivery.",
  },
  {
    icon: Anchor,
    title: "Project & collector focus",
    body: "We specialize in vintage runabouts, mahogany classics, and sportfishers — boats with character.",
  },
];

const process = [
  {
    icon: Search,
    title: "Browse",
    body: "Open any listing for a full photo gallery, specs, and an honest condition write-up.",
  },
  {
    icon: MessageCircle,
    title: "Ask",
    body: "Message @essex_jackson on Telegram with your questions — replies typically within hours.",
  },
  {
    icon: MapPin,
    title: "Inspect",
    body: "Schedule a viewing in person, or request a live video walk-around from anywhere.",
  },
  {
    icon: CheckCircle2,
    title: "Take it home",
    body: "Settle, get the signed title, hitch up the trailer, and head for the water.",
  },
];

const faqs = [
  {
    q: "How do I make an offer or ask a question?",
    a: "All inquiries go through Telegram — message @essex_jackson directly. It's the fastest way to get pricing, extra photos, or schedule a viewing.",
  },
  {
    q: "Are prices negotiable?",
    a: "Reasonable offers are always considered. Cash and quick pickups get our best numbers. Reach out on Telegram for the current asking figure on any listing.",
  },
  {
    q: "Can I inspect a boat in person?",
    a: "Yes — in-person inspection is encouraged and easy to arrange. Message on Telegram to coordinate a viewing.",
  },
  {
    q: "Can you ship a boat to me?",
    a: "We don't run our own transport, but we work with trusted haulers and can introduce you to operators who quote competitive cross-country rates.",
  },
  {
    q: "Are titles and trailers included?",
    a: "Each listing specifies what's included. Most boats come with a clean title and a road-ready single- or tandem-axle trailer.",
  },
];

function Index() {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = listings.find((l) => l.id === openId) ?? null;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#top" className="flex items-center gap-2 font-bold text-primary">
            <Ship className="h-6 w-6" />
            <span className="text-lg tracking-tight">Essex Marine</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#listings" className="transition hover:text-foreground">Listings</a>
            <a href="#why" className="transition hover:text-foreground">Why us</a>
            <a href="#process" className="transition hover:text-foreground">How it works</a>
            <a href="#faq" className="transition hover:text-foreground">FAQ</a>
          </nav>
          <a href={TELEGRAM} target="_blank" rel="noreferrer">
            <Button size="sm" className="gap-2">
              <Send className="h-4 w-4" /> Inquire
            </Button>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" style={{ background: "var(--gradient-soft)" }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              {listings.filter((l) => l.status === "Available").length} boats available now
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Classic boats,{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                straight from the dock
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-muted-foreground sm:text-lg">
              Vintage runabouts, mahogany classics, and project hulls — hand-picked, honestly described, and sold directly. Tap any listing to see the full story.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#listings">
                <Button size="lg" className="gap-2" style={{ boxShadow: "var(--shadow-elegant)" }}>
                  See the boats <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href={TELEGRAM} target="_blank" rel="noreferrer">
                <Button size="lg" variant="outline" className="gap-2">
                  <Send className="h-4 w-4" /> Telegram
                </Button>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <Stat number="20+" label="Years on the water" />
              <Stat number="100%" label="Direct from seller" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {listings.slice(0, 4).map((l, i) => (
              <button
                key={l.id}
                onClick={() => setOpenId(l.id)}
                className={`group relative overflow-hidden rounded-2xl bg-card text-left transition hover:-translate-y-1 ${
                  i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"
                }`}
                style={{ boxShadow: "var(--shadow-elegant)" }}
              >
                <img
                  src={l.images[0]}
                  alt={l.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading={i === 0 ? undefined : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                    {l.year} • {l.type}
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-sm font-semibold text-white sm:text-base">
                    {l.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section id="listings" className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Current Inventory</div>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pick a boat. Open it up.
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Tap any card for the full gallery, condition report, and what's included. Reach out on Telegram with questions.
            </p>
          </div>
          <a href={TELEGRAM} target="_blank" rel="noreferrer" className="hidden sm:block">
            <Button variant="outline" className="gap-2">
              <Send className="h-4 w-4" /> Ask about inventory
            </Button>
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} onOpen={() => setOpenId(l.id)} />
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Why Essex Marine</div>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Buying a classic boat should feel good
            </h2>
            <p className="mt-3 text-muted-foreground">
              Honest descriptions, real photos, and a human on the other end of the message.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-primary-foreground"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">How it works</div>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From browse to boat ramp
          </h2>
          <p className="mt-3 text-muted-foreground">
            Four simple steps. No accounts, no portals, no spam.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="relative">
              <div
                className="rounded-2xl border border-border bg-card p-6"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-3xl font-bold text-muted-foreground/30">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">FAQ</div>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Questions, answered
            </h2>
          </div>

          <Accordion type="single" collapsible className="mt-10">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-card px-4 data-[state=open]:shadow-md mb-3"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Still wondering something?{" "}
            <a href={TELEGRAM} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">
              Ask on Telegram →
            </a>
          </p>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="px-4 py-20">
        <div
          className="mx-auto max-w-5xl overflow-hidden rounded-3xl p-8 text-center sm:p-14"
          style={{ background: "var(--gradient-hero)", boxShadow: "var(--shadow-elegant)" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Found one you like?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
            Pricing, extra photos, viewings, shipping — all handled directly on Telegram. Fast, friendly replies.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={TELEGRAM} target="_blank" rel="noreferrer">
              <Button size="lg" variant="secondary" className="gap-2">
                <Send className="h-5 w-5" /> Message @essex_jackson
              </Button>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Ship className="h-4 w-4 text-primary" />
            <span>Essex Marine — Classic & Project Boats</span>
          </div>
          <a href={TELEGRAM} target="_blank" rel="noreferrer" className="hover:text-primary">
            Telegram: @essex_jackson
          </a>
        </div>
      </footer>

      <ListingModal listing={active} open={!!openId} onOpenChange={(o) => !o && setOpenId(null)} />
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-foreground">{number}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function ListingCard({ listing, onOpen }: { listing: Listing; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition hover:-translate-y-1"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <div className="flex flex-col gap-2">
            <Badge
              variant={listing.status === "Available" ? "default" : "secondary"}
              className="w-fit backdrop-blur"
            >
              {listing.status}
            </Badge>
            <Badge variant="secondary" className="w-fit bg-background/90 font-bold text-foreground backdrop-blur">
              ${listing.price.toLocaleString()}
            </Badge>
          </div>
        </div>
        {listing.images.length > 1 && (
          <div className="absolute bottom-3 right-3 rounded-full bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur">
            {listing.images.length} photos
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {listing.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{listing.tagline}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
          <Pill label="Year" value={String(listing.year)} />
          <Pill label="Type" value={listing.type} />
          <Pill label="Length" value={listing.length} />
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-primary">View details</span>
            <span className="text-[10px] text-muted-foreground italic">
              + ${listing.inspectionFee} inspection fee
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" />
        </div>
      </div>
    </button>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted/60 px-2 py-1.5 text-center">
      <div className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 truncate text-xs font-semibold text-foreground">{value}</div>
    </div>
  );
}
