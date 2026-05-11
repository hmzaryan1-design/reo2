
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

const BRAND = {
  name: "Riad El Omor",
  arabic: "رياض العمر",
  signature: "La voix libanaise du live oriental au Maroc",
  signatureAr: "الصوت اللبناني للحفلات واللايف الشرقي في المغرب",
  whatsapp: "212600000000",
  email: "booking@riadelomor.com",
  location: "Basé au Maroc · Disponible à l’international",
  socials: {
    instagram: "https://www.instagram.com/riadelomor/",
    facebook: "https://www.facebook.com/riadelomor/",
    youtube: "https://www.youtube.com/@riadelomorofficiel5934",
    epk: "#",
  },
};

const navItems = [
  { label: "Accueil", href: "#home" },
  { label: "Parcours", href: "#artist" },
  { label: "Prestations", href: "#live" },
  { label: "Médias", href: "#media" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const platforms = [
  { name: "Instagram", value: "Reels, actualités, annonces de dates et extraits live." },
  { name: "Facebook", value: "Communauté historique, albums photos, événements et annonces officielles." },
  { name: "YouTube", value: "Clips officiels, sessions live, interviews et archives vidéo." },
  { name: "Streaming", value: "Catalogue musical disponible sur les principales plateformes d’écoute." },
];

const performanceFormats = [
  {
    title: "Mariages & fiançailles",
    description: "Une prestation orientale live pour accompagner les moments forts d’une célébration.",
    icon: "users",
  },
  {
    title: "Soirées orientales",
    description: "Un format chaleureux pour restaurants, lounges, hôtels et soirées privées.",
    icon: "music",
  },
  {
    title: "Événements privés",
    description: "Une présence artistique élégante pour réceptions premium et événements corporate.",
    icon: "star",
  },
  {
    title: "Scène & festivals",
    description: "Un format adapté aux plateaux TV, festivals culturels et grands événements publics.",
    icon: "mic",
  },
];

const mediaMentions = ["SNRT News", "Medi1TV", "Al-Quds Al-Arabi", "Aujourd’hui le Maroc"];
const musicHighlights = ["Michwar El Hob", "Beirut Betjmaana", "Ya Habib Chaab", "Dialna Dialna"];

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "menu":
      return <svg {...common}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>;
    case "x":
      return <svg {...common}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
    case "send":
      return <svg {...common}><path d="M22 2 11 13" /><path d="m22 2-7 20-4-9-9-4 20-7Z" /></svg>;
    case "play":
      return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="m10 8 6 4-6 4V8Z" /></svg>;
    case "pin":
      return <svg {...common}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "phone":
      return <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.92.33 1.82.63 2.68a2 2 0 0 1-.45 2.11L8 9.79a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.3 1.76.51 2.68.63A2 2 0 0 1 22 16.92Z" /></svg>;
    case "mail":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
    case "music":
      return <svg {...common}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>;
    case "users":
      return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "star":
      return <svg {...common}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" /></svg>;
    case "mic":
      return <svg {...common}><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Z" /><path d="M19 11a7 7 0 0 1-14 0" /><path d="M12 18v4" /><path d="M8 22h8" /></svg>;
    case "external":
      return <svg {...common}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6" /><path d="M10 14 21 3" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

function buildWhatsAppUrl(form) {
  const lines = [
    `Bonjour, je souhaite contacter l’équipe de ${BRAND.name}.`,
    `Nom : ${form.name || ""}`,
    `Téléphone : ${form.phone || ""}`,
    `Type d’événement : ${form.eventType || ""}`,
    `Ville : ${form.city || ""}`,
    `Date : ${form.date || ""}`,
    `Message : ${form.message || ""}`,
  ];
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function SectionLabel({ number, label }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-[#B8922A]">
      <span>{number}</span>
      <span className="h-px w-10 bg-[#B8922A]/50" />
      <span>{label}</span>
    </div>
  );
}

function App() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: "",
    city: "",
    date: "",
    message: "",
  });

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(form), [form]);
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="min-h-screen bg-[#080705] text-[#F3EDE1] selection:bg-[#B8922A] selection:text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#080705]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8922A]/40 font-serif text-xl italic text-[#D7BA6A] transition group-hover:border-[#D7BA6A]">R</div>
            <div>
              <div className="font-serif text-lg font-black tracking-[0.22em] text-[#D7BA6A]">RIAD</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/35">Press & Booking</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-[11px] uppercase tracking-[0.22em] text-white/45 transition hover:text-[#D7BA6A]">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#booking" className="hidden rounded-full bg-[#B8922A] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-black transition hover:bg-[#D7BA6A] md:inline-flex">
            Réserver
          </a>

          <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Ouvrir le menu">
            {open ? <Icon name="x" /> : <Icon name="menu" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 bg-[#080705] px-5 py-5 md:hidden">
            <div className="grid gap-4">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="font-serif text-2xl italic text-white/70">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(184,146,42,0.20),transparent_30%),radial-gradient(circle_at_35%_70%,rgba(110,20,20,0.22),transparent_30%)]" />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden md:block">
            <div className="h-full w-full bg-[linear-gradient(to_right,#080705_0%,rgba(8,7,5,0.08)_45%,rgba(8,7,5,0)_100%),url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-70" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.05fr_0.95fr] md:px-8">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#B8922A]/30 bg-black/25 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-[#D7BA6A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D7BA6A]" />
                Artiste · Live · Booking
              </div>

              <h1 className="font-serif text-6xl font-black leading-[0.92] tracking-tight md:text-8xl lg:text-9xl">
                RIAD<br />EL OMOR
              </h1>
              <div className="mt-6 font-serif text-4xl text-[#D7BA6A] md:text-5xl">{BRAND.arabic}</div>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65 md:text-xl">
                {BRAND.signature}. Un artiste libanais installé au Maroc, disponible pour mariages, soirées privées, hôtels, festivals et plateaux médias.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Live oriental", "Mariages", "Soirées privées", "Festivals"].map((tag) => (
                  <span key={tag} className="rounded-full border border-[#B8922A]/35 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#D7BA6A]">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href="#booking" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#B8922A] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-black transition hover:bg-[#D7BA6A]">
                  Demander une date <Icon name="send" size={16} />
                </a>
                <a href="#media" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm uppercase tracking-[0.22em] text-white/75 transition hover:border-[#B8922A]/60 hover:text-[#D7BA6A]">
                  Voir les médias <Icon name="play" size={16} />
                </a>
              </div>
            </motion.div>

            <div className="relative hidden items-end justify-end md:flex">
              <div className="max-w-sm rounded-3xl border border-white/10 bg-black/35 p-6 shadow-2xl backdrop-blur">
                <p className="font-serif text-2xl italic text-white/85">“Une voix orientale, une présence live, un lien naturel entre le Liban et le Maroc.”</p>
                <div className="mt-6 flex items-center gap-3 text-sm text-white/45">
                  <Icon name="pin" size={16} className="text-[#D7BA6A]" />
                  {BRAND.location}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="artist" className="bg-[#F1ECDD] py-24 text-[#11100D]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
            <div>
              <SectionLabel number="01" label="Parcours" />
              <h2 className="font-serif text-5xl font-black leading-tight md:text-6xl">Une voix libanaise, une scène marocaine.</h2>
            </div>
            <div className="space-y-7 text-lg leading-9 text-black/65">
              <p>
                Riad El Omor est un chanteur libanais installé au Maroc. Son univers réunit chanson arabe, émotion orientale et présence scénique, avec une affinité particulière pour les événements live et les célébrations privées.
              </p>
              <p>
                Son profil s’adresse aux organisateurs qui recherchent une prestation élégante, identifiable et adaptée aux publics marocain, libanais et arabophone.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {[["Origine", "Liban"], ["Base", "Maroc"], ["Univers", "Live oriental"]].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-black/10 bg-white/45 p-5">
                    <div className="text-[10px] uppercase tracking-[0.28em] text-[#9A7622]">{k}</div>
                    <div className="mt-2 font-serif text-2xl font-bold">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="live" className="py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionLabel number="02" label="Prestations" />
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="max-w-3xl font-serif text-5xl font-black leading-tight md:text-6xl">Des formats pensés pour la scène et les événements.</h2>
              <p className="max-w-md text-white/50">Une offre claire pour les mariages, les soirées privées, les hôtels, les festivals et les médias.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              {performanceFormats.map((item) => (
                <div key={item.title} className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#B8922A]/50 hover:bg-white/[0.05]">
                  <Icon name={item.icon} size={28} className="mb-8 text-[#D7BA6A]" />
                  <h3 className="font-serif text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/50">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#120F0A] py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8">
            <div className="rounded-3xl border border-[#B8922A]/20 bg-[#0B0906] p-8">
              <SectionLabel number="03" label="Musique" />
              <h2 className="font-serif text-4xl font-black">Sélection musicale</h2>
              <div className="mt-8 grid gap-3">
                {musicHighlights.map((track) => (
                  <div key={track} className="flex items-center justify-between border-b border-white/10 py-4">
                    <span className="text-white/75">{track}</span>
                    <Icon name="music" size={18} className="text-[#D7BA6A]" />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-[#B8922A]/20 bg-[#0B0906] p-8">
              <SectionLabel number="04" label="Presse & TV" />
              <h2 className="font-serif text-4xl font-black">Présence média</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {mediaMentions.map((m) => <div key={m} className="rounded-2xl border border-white/10 p-5 text-white/70">{m}</div>)}
              </div>
              <p className="mt-6 text-sm leading-7 text-white/45">Des références utiles pour les journalistes, organisateurs, festivals et partenaires médias.</p>
            </div>
          </div>
        </section>

        <section id="media" className="bg-[#F1ECDD] py-24 text-[#11100D]">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionLabel number="05" label="Plateformes" />
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="font-serif text-5xl font-black leading-tight md:text-6xl">Liens officiels.</h2>
              <a href="#booking" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-[#9A7622]">
                Contact booking <Icon name="external" size={15} />
              </a>
            </div>
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white/55">
              {platforms.map((p, index) => (
                <div key={p.name} className={`grid gap-4 p-6 md:grid-cols-[0.3fr_1fr] ${index !== platforms.length - 1 ? "border-b border-black/10" : ""}`}>
                  <div className="font-serif text-2xl font-bold">{p.name}</div>
                  <div className="text-black/55">{p.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
            <div>
              <SectionLabel number="06" label="Booking" />
              <h2 className="font-serif text-5xl font-black leading-tight md:text-6xl">Demander une date.</h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-white/55">Pour mariages, soirées privées, hôtels, festivals, plateaux médias et événements corporate.</p>
              <div className="mt-8 grid gap-4">
                <div className="flex items-center gap-3 text-white/65"><Icon name="phone" size={18} className="text-[#D7BA6A]" /> WhatsApp booking : +{BRAND.whatsapp}</div>
                <div className="flex items-center gap-3 text-white/65"><Icon name="mail" size={18} className="text-[#D7BA6A]" /> {BRAND.email}</div>
                <div className="flex items-center gap-3 text-white/65"><Icon name="pin" size={18} className="text-[#D7BA6A]" /> {BRAND.location}</div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Nom complet" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none transition placeholder:text-white/25 focus:border-[#B8922A]/70" />
                <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Téléphone" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none transition placeholder:text-white/25 focus:border-[#B8922A]/70" />
                <select value={form.eventType} onChange={(e) => update("eventType", e.target.value)} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none transition focus:border-[#B8922A]/70">
                  <option value="">Type d’événement</option>
                  <option>Mariage</option>
                  <option>Soirée privée</option>
                  <option>Restaurant / Lounge</option>
                  <option>Festival</option>
                  <option>Média / TV</option>
                  <option>Corporate</option>
                </select>
                <input value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Ville" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none transition placeholder:text-white/25 focus:border-[#B8922A]/70" />
                <input value={form.date} onChange={(e) => update("date", e.target.value)} type="date" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none transition focus:border-[#B8922A]/70" />
                <input value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Message" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none transition placeholder:text-white/25 focus:border-[#B8922A]/70" />
              </div>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#B8922A] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-black transition hover:bg-[#D7BA6A]">
                Envoyer via WhatsApp <Icon name="send" size={16} />
              </a>
              <p className="mt-4 text-xs leading-6 text-white/35">Le message s’ouvre dans WhatsApp avec les informations déjà remplies. Remplacer le numéro par le contact officiel avant mise en ligne.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
            <div>
              <div className="font-serif text-3xl font-black text-[#D7BA6A]">{BRAND.name}</div>
              <div className="mt-2 text-white/45">{BRAND.signatureAr}</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 transition hover:border-[#B8922A]/60 hover:text-[#D7BA6A]" href={BRAND.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 transition hover:border-[#B8922A]/60 hover:text-[#D7BA6A]" href={BRAND.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
              <a className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 transition hover:border-[#B8922A]/60 hover:text-[#D7BA6A]" href={BRAND.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 transition hover:border-[#B8922A]/60 hover:text-[#D7BA6A]" href={BRAND.socials.epk}>EPK PDF</a>
            </div>
          </div>
        </section>
      </main>

      <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#B8922A] px-5 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-2xl transition hover:bg-[#D7BA6A]">
        <Icon name="phone" size={15} /> Booking
      </a>
    </div>
  );
}

export default App;
