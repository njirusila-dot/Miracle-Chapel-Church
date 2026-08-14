// Miracle Chapel style note: this page follows Warm Liturgical Modernism — documentary photography,
// editorial asymmetry, deep teal, burgundy, antique gold, and a generous sense of welcome.
import { useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Sparkles,
  X,
} from "lucide-react";

const assets = {
  logo: "/manus-storage/miracle-chapel-logo_b649f628.jpeg",
  mark: "/manus-storage/miracle-chapel-mark_da6b51d2.png",
  hero: "/manus-storage/miracle-chapel-hero_2f706584.jpg",
  worship: "/manus-storage/miracle-chapel-worship_74f649a6.jpg",
  scripture: "/manus-storage/miracle-chapel-scripture_3111a0c2.jpg",
  community: "/manus-storage/miracle-chapel-community_ac750f80.jpg",
  keyboard: "/manus-storage/church-worship-keyboard_5ea6e265.jpg",
  speaker: "/manus-storage/church-speaker_0fd35e25.webp",
  hall: "/manus-storage/church-hall_229e294f.webp",
  sanctuary: "/manus-storage/church-sanctuary_b56dc3ee.webp",
};

const navigation = [
  { label: "Our church", href: "#about" },
  { label: "Worship", href: "#worship" },
  { label: "Community", href: "#community" },
  { label: "Gallery", href: "#gallery" },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="section-label">
      <span className="ray-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>{children}</span>
    </div>
  );
}

function ArrowLink({ href, children, light = false }: { href: string; children: string; light?: boolean }) {
  return (
    <a className={`arrow-link${light ? " arrow-link-light" : ""}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="utility-bar">
          <div className="site-container utility-inner">
            <p>Sunday worship · Everyone is welcome</p>
            <a href="#visit">Need prayer or counselling? <span>Reach out</span> <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="site-container nav-row">
          <a className="brand-lockup" href="#top" aria-label="Miracle Chapel home">
            <img className="brand-logo" src={assets.logo} alt="Miracle Chapel logo" />
            <span className="brand-type">
              <strong>Miracle</strong>
              <span>Chapel</span>
            </span>
          </a>
          <nav id="main-navigation" className={`main-nav${menuOpen ? " main-nav-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-visit" href="#visit" onClick={closeMenu}>
              Plan a visit <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            {menuOpen ? <X size={25} strokeWidth={1.7} /> : <Menu size={25} strokeWidth={1.7} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <img className="hero-image" src={assets.hero} alt="A softly lit church sanctuary prepared for worship" />
          <div className="hero-shade" />
          <div className="site-container hero-content">
            <div className="hero-copy">
              <SectionLabel>Miracle Chapel · Kis­erian</SectionLabel>
              <h1 id="hero-title">A place to bring your <em>whole week.</em></h1>
              <p className="hero-intro">We are a local Christian community shaped by prayer, worship, and the simple joy of walking with one another.</p>
              <div className="hero-actions">
                <a className="primary-button" href="#visit">Plan your first visit <ArrowUpRight size={18} aria-hidden="true" /></a>
                <a className="text-button" href="#worship">See how we gather <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="hero-note">
              <span>01</span>
              <p>There is room here for questions, quiet, celebration, and the next step.</p>
            </div>
          </div>
          <div className="hero-edge-note" aria-hidden="true">A living church for everyday lives</div>
        </section>

        <section className="intro-section" id="about" aria-labelledby="intro-title">
          <div className="site-container intro-grid">
            <div className="intro-statement">
              <SectionLabel>Our church</SectionLabel>
              <h2 id="intro-title">Faith that meets you in the middle of real life.</h2>
            </div>
            <div className="intro-copy">
              <p className="large-copy">Miracle Chapel is a place to slow down, look up, and find people who will walk with you. We make space for honest prayer, thoughtful teaching, joyful worship, and practical care.</p>
              <ArrowLink href="#community">Meet the community</ArrowLink>
            </div>
          </div>
        </section>

        <section className="worship-section" id="worship" aria-labelledby="worship-title">
          <div className="site-container worship-grid">
            <div className="worship-image-wrap">
              <img className="worship-image" src={assets.keyboard} alt="A worship leader preparing music at a church keyboard" loading="lazy" />
              <div className="image-caption">The room becomes a family when we gather.</div>
            </div>
            <div className="worship-copy">
              <SectionLabel>Worship & prayer</SectionLabel>
              <h2 id="worship-title">Come with your questions. Leave with a little more hope.</h2>
              <p>Our gatherings are simple, prayerful, and open to people at every point in the journey. Expect music, scripture, a practical message, and time to be known.</p>
              <div className="service-details">
                <div className="detail-row">
                  <Clock3 size={20} strokeWidth={1.6} aria-hidden="true" />
                  <div><strong>Sunday worship</strong><span>Gather with us each Sunday</span></div>
                </div>
                <div className="detail-row">
                  <MapPin size={20} strokeWidth={1.6} aria-hidden="true" />
                  <div><strong>Miracle Chapel Kis­erian</strong><span>A generous room in the heart of the community</span></div>
                </div>
              </div>
              <ArrowLink href="#visit">Find your way here</ArrowLink>
            </div>
          </div>
          <div className="worship-stripe" aria-hidden="true" />
        </section>

        <section className="scripture-section" aria-labelledby="scripture-title">
          <div className="site-container scripture-grid">
            <div className="scripture-copy">
              <SectionLabel>A word for the week</SectionLabel>
              <Quote size={28} strokeWidth={1.2} className="quote-icon" aria-hidden="true" />
              <h2 id="scripture-title">“Come to me, all you who are weary and burdened, and I will give you rest.”</h2>
              <p className="scripture-reference">Matthew 11:28</p>
            </div>
            <div className="scripture-image-wrap">
              <img src={assets.scripture} alt="An open Bible beside a small brass cross and greenery" loading="lazy" />
              <img className="scripture-mark" src={assets.mark} alt="" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="community-section" id="community" aria-labelledby="community-title">
          <div className="site-container community-grid">
            <div className="community-copy">
              <SectionLabel>Life together</SectionLabel>
              <h2 id="community-title">Church is more than a Sunday. It is people beside you.</h2>
              <p>From prayer and counselling to practical service, we believe faith grows in the ordinary moments we share. There is no perfect way to arrive here — only a next step.</p>
              <div className="community-actions">
                <a className="primary-button primary-button-teal" href="#visit">Find your people <ArrowUpRight size={18} aria-hidden="true" /></a>
                <ArrowLink href="#gallery">See the life of the chapel</ArrowLink>
              </div>
            </div>
            <div className="community-image-wrap">
              <img src={assets.community} alt="Church community gathered together in a bright hall" loading="lazy" />
              <div className="community-tag"><HeartHandshake size={19} strokeWidth={1.6} aria-hidden="true" /><span>Open hands. Open doors.</span></div>
            </div>
          </div>
        </section>

        <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
          <div className="site-container gallery-heading">
            <div><SectionLabel>From the chapel</SectionLabel><h2 id="gallery-title">A room with a story.</h2></div>
            <p>These walls have held quiet prayers, joyful songs, shared meals, and the everyday work of becoming a people.</p>
          </div>
          <div className="site-container gallery-mosaic">
            <figure className="gallery-card gallery-card-wide">
              <img src={assets.sanctuary} alt="Miracle Chapel sanctuary prepared with chairs and a central platform" loading="lazy" />
              <figcaption><span>01</span> A place prepared for gathering</figcaption>
            </figure>
            <figure className="gallery-card gallery-card-tall">
              <img src={assets.speaker} alt="A woman speaking inside Miracle Chapel" loading="lazy" />
              <figcaption><span>02</span> Voices that make room for hope</figcaption>
            </figure>
            <figure className="gallery-card gallery-card-small">
              <img src={assets.hall} alt="The bright interior of the Miracle Chapel hall" loading="lazy" />
              <figcaption><span>03</span> Everyday space, shared well</figcaption>
            </figure>
          </div>
        </section>

        <section className="visit-section" id="visit" aria-labelledby="visit-title">
          <div className="site-container visit-grid">
            <div className="visit-heading">
              <img className="visit-mark" src={assets.mark} alt="" aria-hidden="true" />
              <SectionLabel>Plan a visit</SectionLabel>
              <h2 id="visit-title">You do not have to figure it out alone.</h2>
            </div>
            <div className="visit-copy">
              <p>Whether you are looking for a church, asking for prayer, or simply curious, start with a message. Our team will help you find the right next step.</p>
              <div className="visit-contact-list">
                <a href="mailto:njirusila@gmail.com"><Mail size={18} strokeWidth={1.6} aria-hidden="true" /><span>Email the chapel team</span><ArrowUpRight size={15} aria-hidden="true" /></a>
                <a href="tel:0713124211"><Phone size={18} strokeWidth={1.6} aria-hidden="true" /><span>Call for prayer & counselling · 0713124211</span><ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              <p className="contact-note"><Sparkles size={15} strokeWidth={1.7} aria-hidden="true" /> Contact details can be updated here by the chapel team.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-top">
          <a className="brand-lockup footer-brand" href="#top" aria-label="Miracle Chapel home">
            <img className="brand-logo" src={assets.logo} alt="Miracle Chapel logo" />
            <span className="brand-type"><strong>Miracle</strong><span>Chapel</span></span>
          </a>
          <div className="footer-phrase">Come as you are.<br /><em>Find people beside you.</em></div>
          <a className="back-to-top" href="#top">Back to top <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} Miracle Chapel</span>
          <span>Prayer · Worship · Community</span>
          <span>Kiserian, Kenya</span>
        </div>
      </footer>
    </div>
  );
}
