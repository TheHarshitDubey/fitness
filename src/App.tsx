import { useState, type FormEvent } from "react";
import {
  Dumbbell, Phone, Mail, MapPin, Calendar, Check, Star, Award, Users, Trophy,
  Heart, Zap, Activity, Target, Lock, Car, Instagram, Facebook, Youtube, Twitter, MessageCircle, ArrowRight,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import trainer4 from "@/assets/trainer-4.jpg";
import facCardio from "@/assets/facility-cardio.jpg";
import facStrength from "@/assets/facility-strength.jpg";
import facFunctional from "@/assets/facility-functional.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import t1 from "@/assets/transform-1.jpg";
import t2 from "@/assets/transform-2.jpg";
import t3 from "@/assets/transform-3.jpg";

const PHONE = "+1 (555) 010-1234";
const PHONE_TEL = "+15550101234";
const WHATSAPP = "15550101234";
const EMAIL = "hello@houseoffitness.com";
const ADDRESS = "248 Iron Avenue, Downtown, Los Angeles, CA";

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Plans />
      <Trainers />
      <Facilities />
      <Transformations />
      <Gallery />
      <BookingAndContact />
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#plans", label: "Plans" },
    { href: "#trainers", label: "Trainers" },
    { href: "#facilities", label: "Facilities" },
    { href: "#stories", label: "Stories" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-bold tracking-wider">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-primary to-destructive">
            <Dumbbell className="h-5 w-5 text-primary-foreground" />
          </span>
          HouseOfFitness<span className="text-primary">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden md:inline-flex btn-hero !py-2.5 !px-5 !text-xs">Free Trial</a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="md:hidden p-2 text-foreground">
          <div className="w-6 space-y-1.5">
            <span className="block h-0.5 bg-foreground" />
            <span className="block h-0.5 bg-foreground" />
            <span className="block h-0.5 bg-foreground" />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="container-x py-4 flex flex-col gap-3 text-sm font-semibold uppercase tracking-wide">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-muted-foreground">{l.label}</a>
            ))}
            <a href="#book" onClick={() => setOpen(false)} className="btn-hero !py-2.5 !text-xs mt-2">Free Trial</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <img
        src={hero}
        alt="Athlete training at House Of Fitness"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/80" />

      <div className="container-x relative z-10 py-20">
        <div className="max-w-3xl animate-fade-up">
          <span className="eyebrow">Premium Strength Club · Est. 2014</span>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.95]">
            Transform Your Body,<br />
            <span className="text-gradient">Transform Your Life</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Build real strength, lasting fitness, and unstoppable health.
            Elite coaching, world-class equipment, and a community that pushes you further.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#book" className="btn-hero"><Calendar className="h-4 w-4" /> Book Free Trial</a>
            <a href={`tel:${PHONE_TEL}`} className="btn-ghost"><Phone className="h-4 w-4" /> Call Now</a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: "12K+", l: "Members" },
              { n: "25+", l: "Coaches" },
              { n: "10Y", l: "Of Results" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl md:text-4xl font-bold text-gradient">{s.n}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    {
      name: "Basic", price: "29", tag: "Start strong",
      features: ["Unlimited gym access", "Locker room & showers", "Cardio & weights floor", "Free Wi-Fi"],
    },
    {
      name: "Pro", price: "59", tag: "Most popular", featured: true,
      features: ["Everything in Basic", "All group classes", "Functional training zone", "1 PT session / month", "Nutrition guide"],
    },
    {
      name: "Elite", price: "119", tag: "Maximum results",
      features: ["Everything in Pro", "4 PT sessions / month", "Custom program & macros", "Body composition scans", "Recovery & sauna access"],
    },
  ];
  return (
    <section id="plans" className="section-pad">
      <div className="container-x">
        <SectionHeader eyebrow="Membership" title="Choose your plan" subtitle="Transparent pricing. No hidden fees. Cancel anytime." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`card-surface p-8 relative overflow-hidden transition-transform hover:-translate-y-1 ${
                p.featured ? "ring-2 ring-primary" : ""
              }`}
            >
              {p.featured && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-destructive text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-lg">
                  {p.tag}
                </div>
              )}
              {!p.featured && <span className="eyebrow">{p.tag}</span>}
              <h3 className="mt-3 font-display text-3xl font-bold uppercase">{p.name}</h3>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-5xl font-display font-bold">${p.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`mt-8 inline-flex w-full justify-center ${p.featured ? "btn-hero" : "btn-ghost"}`}
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trainers() {
  const trainers = [
    { img: trainer1, name: "Marcus Cole", spec: "Strength & Hypertrophy", exp: "12 yrs", cert: "NSCA-CSCS, Precision Nutrition L2" },
    { img: trainer2, name: "Elena Vasquez", spec: "Athletic Conditioning", exp: "9 yrs", cert: "NASM-CPT, USAW L1" },
    { img: trainer3, name: "Derek Sloan", spec: "Powerlifting & Olympic Lifts", exp: "14 yrs", cert: "IPF Coach, USAW L2" },
    { img: trainer4, name: "Sara Kim", spec: "Mobility & Recovery", exp: "8 yrs", cert: "FRC Mobility Specialist, RYT-500" },
  ];
  return (
    <section id="trainers" className="section-pad bg-surface/40">
      <div className="container-x">
        <SectionHeader eyebrow="Coaches" title="Trained by the best" subtitle="Certified, experienced, and obsessed with your results." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <div key={t.name} className="group relative card-surface overflow-hidden">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={t.img} alt={t.name} width={800} height={1000} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-2xl font-bold uppercase">{t.name}</h3>
                  <p className="text-primary text-sm font-semibold uppercase tracking-wider mt-0.5">{t.spec}</p>
                </div>
              </div>
              <div className="p-5 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Trophy className="h-4 w-4 text-primary" /> {t.exp} experience
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Award className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {t.cert}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  const items = [
    { icon: Heart, title: "Cardio Zone", desc: "Treadmills, bikes, rowers, and stair climbers with personal screens.", img: facCardio },
    { icon: Dumbbell, title: "Strength Training", desc: "Olympic platforms, racks, full dumbbell sets up to 110 lbs.", img: facStrength },
    { icon: Activity, title: "Functional Training", desc: "Sled track, rigs, kettlebells, battle ropes, and turf area.", img: facFunctional },
    { icon: Target, title: "Personal Training", desc: "1-on-1 sessions with elite coaches in a dedicated training studio." },
    { icon: Lock, title: "Locker Room", desc: "Spacious lockers, premium showers, sauna, and grooming stations." },
    { icon: Car, title: "Parking", desc: "Secure underground parking with EV charging for all members." },
  ];
  return (
    <section id="facilities" className="section-pad">
      <div className="container-x">
        <SectionHeader eyebrow="Facilities" title="Built for performance" subtitle="Everything you need under one roof — designed to remove every excuse." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <div key={i.title} className="card-surface group overflow-hidden">
              {i.img && (
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={i.img} alt={i.title} width={1200} height={750} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <i.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase">{i.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{i.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Transformations() {
  const stories = [
    { img: t1, name: "James R.", result: "-32 lbs in 6 months", quote: "Titan didn't just rebuild my body — it rebuilt my confidence. The coaches actually care." },
    { img: t2, name: "Priya S.", result: "Gained 8 lbs lean mass", quote: "Best decision I made this year. Strong, fit, and finally in love with training." },
    { img: t3, name: "Antonio M.", result: "Deadlift PR: 405 lbs", quote: "The programming is dialed in. Steady progress every single block — no fluff." },
  ];
  return (
    <section id="stories" className="section-pad bg-surface/40">
      <div className="container-x">
        <SectionHeader eyebrow="Real Members · Real Results" title="Transformation stories" subtitle="Numbers move. Bodies change. Lives transform." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <article key={s.name} className="card-surface overflow-hidden group">
              <div className="relative aspect-[10/7] overflow-hidden">
                <img src={s.img} alt={s.name} width={1000} height={700} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Before · After
                </div>
                <div className="absolute bottom-3 right-3 bg-background/80 backdrop-blur text-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {s.result}
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-0.5 text-accent mb-3">
                  {[0,1,2,3,4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic">"{s.quote}"</p>
                <p className="mt-4 font-display font-bold uppercase tracking-wider text-sm">— {s.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <SectionHeader eyebrow="Inside Titan" title="The gallery" subtitle="A glimpse into the floor where transformations happen daily." />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <img src={g1} alt="Training" width={900} height={1200} loading="lazy"
            className="row-span-2 col-span-2 md:col-span-2 md:row-span-2 h-full w-full object-cover rounded-xl aspect-[3/4]" />
          <img src={g2} alt="Strength" width={900} height={900} loading="lazy"
            className="h-full w-full object-cover rounded-xl aspect-square" />
          <img src={g3} alt="Grip" width={900} height={900} loading="lazy"
            className="h-full w-full object-cover rounded-xl aspect-square" />
          <img src={g4} alt="Boxing" width={900} height={1200} loading="lazy"
            className="col-span-2 md:col-span-2 h-full w-full object-cover rounded-xl aspect-[16/9]" />
        </div>
      </div>
    </section>
  );
}

function BookingAndContact() {
  return (
    <section id="contact" className="section-pad bg-surface/40">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div id="book">
          <span className="eyebrow">Free Trial</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase">Start with a free session</h2>
          <p className="mt-4 text-muted-foreground">
            Tell us about your goals. A coach will reach out within 24 hours to book your trial.
          </p>
          <BookingForm />
        </div>

        <div>
          <span className="eyebrow">Visit Us</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase">Come train with us</h2>
          <div className="mt-6 space-y-4">
            <ContactRow icon={MapPin} label="Address" value={ADDRESS} />
            <ContactRow icon={Phone} label="Phone" value={PHONE} href={`tel:${PHONE_TEL}`} />
            <ContactRow icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
            <ContactRow icon={Zap} label="Hours" value="Mon–Sun · 5:00 AM – 11:00 PM" />
          </div>
          <div className="mt-8 rounded-xl overflow-hidden border border-border h-72">
            <iframe
              title="House Of Fitness location"
              src="https://www.google.com/maps?q=Los+Angeles+Downtown&output=embed"
              className="w-full h-full grayscale-[40%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value, href }: { icon: typeof MapPin; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 p-4 card-surface">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary shrink-0">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="font-semibold mt-0.5 break-words">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block hover:-translate-y-0.5 transition-transform">{inner}</a> : inner;
}

function BookingForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }
  if (sent) {
    return (
      <div className="mt-8 card-surface p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary mb-4">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="font-display text-2xl font-bold uppercase">You're in</h3>
        <p className="text-muted-foreground mt-2">A House Of Fitness coach will call you within 24 hours to lock in your free session.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="mt-8 card-surface p-6 md:p-8 space-y-4">
      <Field label="Full Name" name="name" type="text" placeholder="Alex Johnson" required />
      <Field label="Phone Number" name="phone" type="tel" placeholder="+1 555 010 1234" required />
      <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
      <div>
        <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Fitness Goal</label>
        <select
          name="goal" required
          className="mt-2 w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select a goal</option>
          <option>Lose weight</option>
          <option>Build muscle</option>
          <option>Get stronger</option>
          <option>Improve conditioning</option>
          <option>General fitness & health</option>
        </select>
      </div>
      <button type="submit" className="btn-hero w-full mt-2">
        <Users className="h-4 w-4" /> Book My Free Trial
      </button>
      <p className="text-xs text-muted-foreground text-center">No payment required. No commitment.</p>
    </form>
  );
}

function Field({ label, name, type, placeholder, required }: { label: string; name: string; type: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</label>
      <input
        id={name} name={name} type={type} placeholder={placeholder} required={required}
        className="mt-2 w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground text-lg">{subtitle}</p>}
    </div>
  );
}

function Footer() {
  const socials = [
    { icon: Instagram, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Youtube, href: "#" },
    { icon: Twitter, href: "#" },
  ];
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <a href="#top" className="flex items-center gap-2 font-display text-2xl font-bold tracking-wider">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-primary to-destructive">
              <Dumbbell className="h-5 w-5 text-primary-foreground" />
            </span>
            House Of<span className="text-primary">.</span>FITNESS
          </a>
          <p className="mt-4 max-w-md text-muted-foreground">
            Premium strength and conditioning club. Built for people serious about results.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s, i) => (
              <a key={i} href={s.href} aria-label="social"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display uppercase tracking-widest text-sm mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />{ADDRESS}</li>
            <li><a href={`tel:${PHONE_TEL}`} className="hover:text-foreground flex gap-2"><Phone className="h-4 w-4 text-primary" />{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-foreground flex gap-2"><Mail className="h-4 w-4 text-primary" />{EMAIL}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display uppercase tracking-widest text-sm mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#plans" className="hover:text-foreground">Memberships</a></li>
            <li><a href="#trainers" className="hover:text-foreground">Trainers</a></li>
            <li><a href="#facilities" className="hover:text-foreground">Facilities</a></li>
            <li><a href="#book" className="hover:text-foreground">Free Trial</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x py-5 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Titan Fitness. All rights reserved.</span>
          <span>Built for those who refuse to quit.</span>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Titan Fitness! I'd like to book a free trial.")}`}
      target="_blank" rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full text-white shadow-2xl animate-float"
      style={{ background: "var(--color-whatsapp)" }}
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: "var(--color-whatsapp)" }} />
    </a>
  );
}
