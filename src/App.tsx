import { useEffect, useRef, useState } from "react";
import { translations, menu, type Lang } from "./data";

// Reusable image component using Unsplash placeholders via URL
const IMG = {
  hero: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1800&q=80",
  story: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80",
  story2: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1200&q=80",
  g1: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=80",
  g2: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=80",
  g3: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=1000&q=80",
  g4: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80",
  g5: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80",
  g6: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80",
  res1: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&q=80",
};

const WHATSAPP = "+351962953480";
const WHATSAPP_DISPLAY = "+351 962 953 480";
const ADDRESS = "R. do Arrabalde 17A, 2655-232 Ericeira";
const IG = "@talaythaihouse";

// Scroll fade-in observer hook
function useFadeIn() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Tag({ t }: { t: "V" | "VG" | "GF" }) {
  const cls =
    t === "V"
      ? "bg-emerald-100 text-emerald-800"
      : t === "VG"
      ? "bg-lime-100 text-lime-800"
      : "bg-amber-100 text-amber-800";
  return (
    <span className={`inline-flex items-center justify-center text-[10px] font-semibold tracking-wide px-1.5 py-0.5 rounded ${cls}`}>
      {t}
    </span>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang];
  const drawerRef = useRef<HTMLDivElement>(null);

  useFadeIn();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMenu = () => setMenuOpen(true);
  const waReserveLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lang === "en" ? "Hello! I would like to reserve a table." : "Olá! Gostaria de reservar uma mesa.")}`;
  const waTakeawayLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lang === "en" ? "Hello! I would like to order take-away." : "Olá! Gostaria de pedir take-away.")}`;

  return (
    <div className="min-h-screen text-ink font-sans antialiased">
      {/* NAV */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-cream/90 backdrop-blur-md border-b border-gold/20 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
          <a href="#top" className="flex flex-col leading-none">
            <span className={`font-serif text-2xl md:text-[28px] font-semibold ${scrolled ? "text-ink" : "text-cream"}`}>Talay Thai</span>
            <span className={`text-[10px] tracking-[0.25em] uppercase ${scrolled ? "text-gold-dark" : "text-gold"}`}>House · Ericeira</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#about" className={scrolled ? "text-ink hover:text-gold-dark" : "text-cream/90 hover:text-white"}>
              {lang === "en" ? "About" : "Sobre"}
            </a>
            <a href="#gallery" className={scrolled ? "text-ink hover:text-gold-dark" : "text-cream/90 hover:text-white"}>
              {t.nav.gallery}
            </a>
            <a href="#reserve" className={scrolled ? "text-ink hover:text-gold-dark" : "text-cream/90 hover:text-white"}>
              {t.nav.reserve}
            </a>
            <a href="#delivery" className={scrolled ? "text-ink hover:text-gold-dark" : "text-cream/90 hover:text-white"}>
              {lang === "en" ? "Delivery" : "Entrega"}
            </a>
            <a href="#contact" className={scrolled ? "text-ink hover:text-terracotta-dark" : "text-cream/90 hover:text-white"}>
              {t.nav.contact}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              aria-label="Language"
              onClick={() => setLang(lang === "en" ? "pt" : "en")}
              className={`text-[11px] tracking-[0.15em] uppercase font-medium px-3 py-1.5 transition-colors border-b ${
                scrolled ? "border-transparent text-ink hover:border-terracotta" : "border-transparent text-cream hover:border-cream"
              }`}
            >
              {lang === "en" ? "Português" : "English"}
            </button>
            <button
              onClick={openMenu}
              className="btn-pill text-[12px] tracking-[0.05em] uppercase font-medium px-5 py-2.5 bg-terracotta text-cream hover:bg-terracotta-dark"
            >
              {t.hero.ctaMenu}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMG.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-transparent to-transparent" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 pb-24 md:pb-0 md:pt-32">
          <div className="max-w-2xl fade-up">
            <div className="flex items-center text-gold text-[11px] tracking-[0.35em] uppercase font-medium mb-5 hero-shadow">
              <span className="gold-divider" />
              {t.hero.badge}
              <span className="gold-divider" />
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-medium leading-[0.95] text-cream hero-shadow">
              {t.hero.title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-cream/90 font-light hero-shadow">{t.hero.slogan}</p>
            <p className="mt-4 text-cream/70 max-w-lg leading-relaxed">{t.hero.subtitle}</p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button
                onClick={openMenu}
                className="btn-pill inline-flex items-center justify-center px-8 py-3.5 bg-terracotta text-cream text-[13px] tracking-[0.08em] uppercase font-medium hover:bg-terracotta-dark"
              >
                {t.hero.ctaMenu}
              </button>
              <a
                href={waReserveLink}
                target="_blank"
                rel="noreferrer"
                className="btn-pill inline-flex items-center justify-center px-6 py-3.5 border-b border-cream/50 text-cream text-[13px] tracking-[0.08em] uppercase font-medium hover:text-gold-light hover:border-gold-light"
              >
                {t.hero.ctaReserve}
              </a>
            </div>
          </div>
        </div>

        <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/60 text-[10px] tracking-[0.4em] uppercase flex-col items-center">
          <span className="mb-3">{t.hero.scroll}</span>
          <span className="w-px h-10 bg-cream/40" />
        </div>
      </section>

      {/* STORY / ABOUT */}
      <section id="about" className="py-20 md:py-28 bg-warm">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="fade-up relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={IMG.story} alt="Thai curry" className="w-full h-full object-cover img-hover" />
            </div>
            <div className="hidden md:block absolute -bottom-16 -right-10 w-2/5 aspect-[3/4] overflow-hidden border border-terracotta/20">
              <img src={IMG.story2} alt="Thai street food" className="w-full h-full object-cover img-hover" />
            </div>
          </div>
          <div className="fade-up">
            <div className="flex items-center text-gold-dark text-[11px] tracking-[0.35em] uppercase font-medium mb-4">
              <span className="gold-divider" />
              {t.story.kicker}
              <span className="gold-divider" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[56px] leading-[1.05] text-ink mb-6">{t.story.title}</h2>
            <p className="text-ink/75 leading-relaxed text-[15px] md:text-base mb-5">{t.story.p1}</p>
            <p className="text-ink/75 leading-relaxed text-[15px] md:text-base mb-8 italic">{t.story.p2}</p>
            <div className="grid grid-cols-2 gap-3">
              {[t.story.b1, t.story.b2, t.story.b3, t.story.b4].map((b) => (
                <div key={b} className="flex items-center gap-3 text-sm text-ink/80">
                  <span className="inline-block w-2 h-2 rounded-full bg-terracotta" />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-5 fade-up text-center mb-12">
          <div className="flex items-center justify-center text-terracotta-dark text-[11px] tracking-[0.35em] uppercase font-medium mb-4">
            <span className="terracotta-divider" />
            {t.gallery.kicker}
            <span className="terracotta-divider" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-ink">{t.gallery.title}</h2>
          <p className="mt-4 text-ink/70 max-w-xl mx-auto">{t.gallery.desc}</p>
        </div>

        <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 md:grid-cols-3 gap-px bg-terracotta/10">
          {[
            { src: IMG.g1, span: "row-span-2" },
            { src: IMG.g2, span: "" },
            { src: IMG.g3, span: "" },
            { src: IMG.g4, span: "" },
            { src: IMG.g5, span: "row-span-2" },
            { src: IMG.g6, span: "" },
          ].map((g, i) => (
            <div key={i} className={`overflow-hidden bg-ink/5 ${g.span} ${i === 0 ? "aspect-[3/4] md:aspect-auto" : "aspect-square"}`}>
              <img src={g.src} alt="" className="w-full h-full object-cover img-hover" />
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATIONS */}
      <section id="reserve" className="py-24 md:py-32 bg-ink text-cream relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-terracotta/60 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-terracotta/60 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[24vw] leading-none text-terracotta/10 select-none whitespace-nowrap pointer-events-none">talay</div>
        <div className="relative max-w-3xl mx-auto px-5 text-center fade-up">
          <div className="flex items-center justify-center text-terracotta text-[11px] tracking-[0.35em] uppercase font-medium mb-4">
            <span className="terracotta-divider" />
            {t.reserves.kicker}
            <span className="terracotta-divider" />
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-tight text-cream mb-6">{t.reserves.title}</h2>
          <p className="text-cream/70 leading-relaxed mb-10 max-w-xl mx-auto text-lg">{t.reserves.desc}</p>

            <a
              href={waReserveLink}
              target="_blank"
              rel="noreferrer"
              className="btn-pill inline-flex items-center justify-center px-10 py-4 bg-terracotta text-cream text-[13px] tracking-[0.12em] uppercase font-medium hover:bg-terracotta-dark"
            >
              {t.reserves.cta}
            </a>

          <div className="mt-12 inline-flex items-center gap-3 text-terracotta text-sm">
            <span className="w-6 h-px bg-terracotta/60" />
            {WHATSAPP_DISPLAY}
            <span className="w-6 h-px bg-terracotta/60" />
          </div>
        </div>
      </section>

      {/* DELIVERY */}
      <section id="delivery" className="py-20 md:py-28 bg-cream-dark relative">
        <div className="max-w-5xl mx-auto px-5 text-center fade-up">
          <div className="flex items-center justify-center text-terracotta-dark text-[11px] tracking-[0.35em] uppercase font-medium mb-4">
            <span className="terracotta-divider" />
            {t.delivery.kicker}
            <span className="terracotta-divider" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-ink mb-5">{t.delivery.title}</h2>
          <p className="text-ink/70 max-w-xl mx-auto mb-12">{t.delivery.desc}</p>

          <div className="grid sm:grid-cols-3">
            <a
              href="https://www.ubereats.com"
              target="_blank"
              rel="noreferrer"
              className="btn-pill group text-left bg-cream hover:bg-cream-warm p-8 md:p-10 border-t border-l border-r border-sm:border-r-0 sm:border-b border-line"
            >
              <div className="text-terracotta text-[11px] tracking-[0.2em] uppercase mb-4">Uber Eats</div>
              <div className="font-serif text-2xl md:text-[26px] text-ink mb-2">{t.delivery.ubereats}</div>
              <div className="text-ink/55 text-sm flex items-center justify-between">
                <span>{lang === "en" ? "Order now" : "Pedir agora"}</span>
                <span className="inline-block group-hover:translate-x-1 transition-transform text-terracotta">→</span>
              </div>
            </a>
            <a
              href="https://bolt.eu"
              target="_blank"
              rel="noreferrer"
              className="btn-pill group text-left bg-terracotta hover:bg-terracotta-dark p-8 md:p-10 border-sm:border-b border-line"
            >
              <div className="text-cream/70 text-[11px] tracking-[0.2em] uppercase mb-4">Bolt Food</div>
              <div className="font-serif text-2xl md:text-[26px] text-cream mb-2">{t.delivery.bolt}</div>
              <div className="text-cream/70 text-sm flex items-center justify-between">
                <span>{lang === "en" ? "Order now" : "Pedir agora"}</span>
                <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </a>
            <a
              href={waTakeawayLink}
              target="_blank"
              rel="noreferrer"
              className="btn-pill group text-left bg-cream hover:bg-cream-warm p-8 md:p-10 border border-line"
            >
              <div className="text-terracotta text-[11px] tracking-[0.2em] uppercase mb-4">WhatsApp</div>
              <div className="font-serif text-2xl md:text-[26px] text-ink mb-2">{t.delivery.takeaway}</div>
              <div className="text-ink/55 text-sm flex items-center justify-between">
                <span>{WHATSAPP_DISPLAY}</span>
                <span className="inline-block group-hover:translate-x-1 transition-transform text-terracotta">→</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT + MAP */}
      <section id="contact" className="bg-charcoal text-cream pt-16 md:pt-20 pb-10 border-t border-terracotta/30">
        <div className="max-w-6xl mx-auto px-5 mb-10 text-center fade-up">
          <div className="flex items-center justify-center text-terracotta text-[11px] tracking-[0.35em] uppercase font-medium mb-4">
            <span className="terracotta-divider" />
            {t.footer.contact}
            <span className="terracotta-divider" />
          </div>
          <div className="font-serif text-3xl md:text-4xl text-cream">Talay Thai House</div>
          <div className="text-terracotta text-[11px] tracking-[0.3em] uppercase mt-2">Ericeira · Portugal</div>
        </div>

        <div className="max-w-4xl mx-auto px-5 mb-12 border-y border-terracotta/25">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            <div className="fade-up px-6 md:px-10 py-8 text-center sm:text-left border-b sm:border-b-0 sm:border-r border-terracotta/25">
              <div className="text-terracotta text-[11px] tracking-[0.25em] uppercase mb-3">{t.footer.address}</div>
              <a href="https://maps.google.com/?q=R.+do+Arrabalde+17A+Ericeira" target="_blank" rel="noreferrer" className="text-cream hover:text-terracotta">
                {ADDRESS}
              </a>
            </div>
            <div className="fade-up px-6 md:px-10 py-8 text-center sm:text-left border-b sm:border-b-0 sm:border-r border-terracotta/25">
              <div className="text-terracotta text-[11px] tracking-[0.25em] uppercase mb-3">{t.footer.hours}</div>
              <div className="text-cream">{t.reserves.hours}</div>
              <div className="text-cream/50 text-sm mt-1">{t.reserves.closed}</div>
            </div>
            <div className="fade-up px-6 md:px-10 py-8 text-center sm:text-left">
              <div className="text-terracotta text-[11px] tracking-[0.25em] uppercase mb-3">{t.footer.contact}</div>
              <a href={`tel:${WHATSAPP}`} className="text-cream hover:text-terracotta block">{WHATSAPP_DISPLAY}</a>
              <a href="https://instagram.com/talaythaihouse" target="_blank" rel="noreferrer" className="text-cream/70 hover:text-terracotta text-sm block mt-2">
                {IG}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 fade-up">
          <div className="overflow-hidden border border-terracotta/20">
            <iframe
              title="Map"
              className="w-full h-[300px] md:h-[400px] grayscale contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=R.+do+Arrabalde+17A+Ericeira&output=embed"
            />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 mt-14 pt-6 border-t border-cream/10 text-xs text-cream/40 flex flex-col md:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Talay Thai House — {t.footer.rights}</span>
          <span>Ericeira · Portugal</span>
        </div>
      </section>

      {/* STICKY MOBILE-CTA BAR */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-1 bg-charcoal/95 backdrop-blur-md border border-cream/15 p-1">
        <button onClick={openMenu} className="py-2.5 px-5 bg-terracotta text-cream text-[11px] tracking-[0.12em] uppercase font-medium">
          {t.hero.ctaMenu}
        </button>
        <a href={waReserveLink} target="_blank" rel="noreferrer" className="py-2.5 px-5 text-cream text-[11px] tracking-[0.12em] uppercase font-medium">
          {t.hero.ctaReserve}
        </a>
      </div>

      {/* MENU DRAWER */}
      <div className={`fixed inset-0 z-50 ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
        <div
          onClick={() => setMenuOpen(false)}
          className={`drawer-overlay absolute inset-0 bg-charcoal/60 backdrop-blur-md ${menuOpen ? "is-open" : ""}`}
        />
        <aside
          ref={drawerRef}
          className={`drawer-panel absolute top-0 right-0 h-full w-full sm:w-[520px] lg:w-[580px] bg-cream shadow-2xl ${menuOpen ? "is-open" : ""}`}
        >
          <div className="h-full flex flex-col">
            {/* Drawer header */}
            <div className="relative flex-shrink-0 px-6 md:px-8 pt-10 pb-6 border-b border-terracotta/30 bg-gradient-to-b from-warm to-cream">
              <button
                onClick={() => setMenuOpen(false)}
                aria-label={t.menu.close}
                className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center text-ink/60 hover:text-terracotta transition-colors text-sm tracking-widest"
              >
                <span className="text-[11px] tracking-[0.2em] uppercase mr-2 hidden sm:inline">{t.menu.close}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="text-terracotta-dark text-[11px] tracking-[0.35em] uppercase font-medium mb-2 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-terracotta" /> Talay Thai House
              </div>
              <h3 className="font-serif text-4xl md:text-[44px] text-ink leading-none">{t.menu.title}</h3>
              <p className="mt-3 text-ink/70 text-sm">{t.menu.subtitle}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="inline-block w-2 h-2 rounded-full bg-terracotta" />
                <span className="text-ink/60">{t.menu.average}</span>
                <span className="mx-2 text-ink/20">|</span>
                <Tag t="V" /><span className="text-ink/60 self-center">{t.menu.tags.v}</span>
                <Tag t="VG" /><span className="text-ink/60 self-center">{t.menu.tags.vg}</span>
                <Tag t="GF" /><span className="text-ink/60 self-center">{t.menu.tags.gf}</span>
              </div>
            </div>
            {/* Drawer content - scrollable */}
            <div className="menu-scroll flex-1 overflow-y-auto px-6 md:px-8 py-8">
              {menu.map((cat) => (
                <div key={cat.key} className="mb-10 last:mb-6">
                  <div className="flex items-center mb-5 gap-3">
                    <span className="inline-block w-2 h-2 rounded-full bg-terracotta" />
                    <h4 className="font-serif text-2xl md:text-[28px] text-ink whitespace-nowrap">{t.categories[cat.key] || cat.key}</h4>
                    <span className="ml-2 flex-1 h-px bg-terracotta/30" />
                  </div>
                  <ul className="space-y-5">
                    {cat.items.map((item, i) => (
                      <li key={i} className="group">
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-serif text-lg md:text-xl text-ink">{item.name[lang]}</span>
                            <span className="flex gap-1">
                              {item.tags?.map((tg) => <Tag key={tg} t={tg} />)}
                            </span>
                          </div>
                          <span className="font-serif text-ink text-lg whitespace-nowrap">€{item.price}</span>
                        </div>
                        <p className="mt-1 text-ink/65 text-sm leading-relaxed max-w-[90%]">{item.desc[lang]}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="mt-6 border-t border-gold/20 pt-6 text-center text-ink/60 text-sm italic">
                — {t.menu.average} —
              </div>
            </div>
            {/* Drawer footer */}
            <div className="flex-shrink-0 px-6 md:px-8 py-5 border-t border-terracotta/30 bg-warm flex items-center justify-between gap-3">
              <div className="text-xs text-ink/60">
                <div>{ADDRESS}</div>
                <div className="mt-0.5 text-ink/40">{WHATSAPP_DISPLAY}</div>
              </div>
              <a
                href={waReserveLink}
                target="_blank"
                rel="noreferrer"
                className="btn-pill px-5 py-2.5 bg-terracotta text-cream text-[12px] tracking-[0.08em] uppercase font-medium hover:bg-terracotta-dark whitespace-nowrap"
              >
                {t.reserves.cta}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
