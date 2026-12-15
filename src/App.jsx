import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
document.documentElement.classList.add("js");

const IMG = "https://vcbuilderinc.com/wp-content/uploads/2026/03/";
const PHONE = "(916) 647-3128";
const TEL = "tel:+19166473128";

const SERVICES = [
  { t: "Windows & doors", d: "Energy-efficient replacement windows and entry, patio and sliding doors, installed and sealed properly." },
  { t: "Siding & stucco", d: "New siding, stucco repair and re-skins that hold up to Sacramento summers and winter rain." },
  { t: "Dry rot repair", d: "We find the damage, replace the rotted wood and seal it so it doesn't come back." },
  { t: "Kitchen remodels", d: "Layouts, cabinets, counters and lighting, from a refresh to a full gut and rebuild." },
  { t: "Bathroom remodels", d: "Tile, walk-in showers, shower glass, tubs and vanities, done start to finish." },
  { t: "Interior & exterior paint", d: "Clean prep, quality paint and sharp lines, inside and out." },
];

const PROJECTS = [
  { t: "Siding project, Midtown", d: "Durable, modern siding with a clean, updated finish.", src: IMG + "Bathroom-Remodels-Stock-Photo-scaled.jpeg" },
  { t: "Bathroom remodel, Folsom", d: "Marble tile, glass walk-in shower, freestanding soaking tub, navy cabinetry and brass fixtures.", src: IMG + "Bathroom-Remodels-scaled.jpeg" },
  { t: "Kitchen remodel, Rocklin", d: "Natural wood cabinets, exposed ceiling beams and a large island, modern meets rustic.", src: IMG + "Kitchen-Image-3-scaled.jpeg" },
  { t: "Kitchen remodel, Loomis", d: "Marble surfaces, deep navy cabinets and brass accents with a smarter layout.", src: IMG + "Kitchen-Image-2-scaled.jpeg" },
];

const STEPS = [
  { t: "Consultation & estimate", d: "We visit, look at the job and give you a clear, written estimate. Free." },
  { t: "Plan & install", d: "Once you approve, we lock in scope, materials and timeline, then get to work." },
  { t: "Final walkthrough", d: "We walk the finished job with you and don't call it done until you're happy." },
];

const WHY = [
  { t: "Licensed & insured", d: "California license #972224, fully insured." },
  { t: "No hidden costs", d: "Detailed, transparent estimates before any work starts." },
  { t: "Clear communication", d: "You hear from us from consultation through walkthrough." },
  { t: "On time, on schedule", d: "We show up when we say and keep the job moving." },
];

const FAQS = [
  { q: "Do you offer free estimates?", a: "Yes. Estimates are free in Sacramento and the surrounding areas." },
  { q: "Are you licensed and insured?", a: "Yes. VC Builders is fully licensed (CA #972224) and insured in California." },
  { q: "How long does a project take?", a: "Small jobs take a few weeks. Larger remodels or additions can take several months. You'll get a timeline with your estimate." },
  { q: "Do you handle permits?", a: "Yes. We help with permits, planning and project management so you don't have to chase it." },
  { q: "How do I get started?", a: "Call " + PHONE + " or fill out the estimate form and we'll schedule a consultation." },
];

const NAV = [["Services", "#services"], ["Projects", "#projects"], ["Process", "#process"], ["FAQ", "#faq"], ["Contact", "#estimate"]];

const Phone = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>);
const Shield = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>);
const Check = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>);
const Plus = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>);

function Reveal({ children, as: Tag = "div", className = "", ...rest }) {
  const ref = useRef(null);
  const [pending, setPending] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return;
    setPending(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPending(false); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    const t = setTimeout(() => { setPending(false); io.disconnect(); }, 2500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return <Tag ref={ref} className={`reveal ${pending ? "pending" : ""} ${className}`} {...rest}>{children}</Tag>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="wrap">
        <a href="#top" className="logo" aria-label="VC Builders home"><img src={IMG + "VC-Builder-Attachment.png"} alt="VC Builder Inc" /></a>
        <nav aria-label="Main"><ul className="nav-links">{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></nav>
        <div className="nav-right">
          <a className="nav-phone" href={TEL}>{PHONE}</a>
          <a className="btn btn-primary" href="#estimate">Free estimate</a>
          <button className="menu-btn" aria-expanded={open} aria-controls="mmenu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
      </div>
      <div id="mmenu" className={`mobile-menu ${open ? "open" : ""}`}>
        <ul>
          {NAV.map(([l, h]) => <li key={h}><a href={h} onClick={close}>{l}</a></li>)}
          <li><a href={TEL} onClick={close}>Call {PHONE}</a></li>
          <li><a className="btn btn-primary" href="#estimate" onClick={close}>Get a free estimate</a></li>
        </ul>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Windows, siding and remodels, built right.</h1>
          <p className="lede">Sacramento's licensed contractor for the outside and inside of your home.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#estimate">Get a free estimate</a>
            <a className="btn btn-ghost" href={TEL}><Phone />{PHONE}</a>
          </div>
          <div className="license"><Shield />Licensed and insured, CA Lic. #972224</div>
        </div>
        <div className="hero-photo">
          <img src={IMG + "BG-14-1-1.webp"} alt="Two-story home with new gray lap siding and white-trimmed windows" fetchpriority="high" />
          <div className="hero-tag"><strong>Sacramento and nearby</strong>Folsom, Rocklin, Loomis, Midtown</div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2>Inside and out, one crew.</h2>
          <p className="lede">From a rotted fascia board to a full kitchen, we handle the whole job so you don't juggle trades.</p>
        </Reveal>
        <Reveal className="svc-grid">
          {SERVICES.map((s, i) => (
            <article className="svc" key={s.t}>
              <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  const [i, setI] = useState(0);
  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); setI((i + 1) % PROJECTS.length); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); setI((i - 1 + PROJECTS.length) % PROJECTS.length); }
  };
  return (
    <section className="projects on-slate" id="projects">
      <div className="wrap">
        <div className="proj-head">
          <h2>Recent work.</h2>
          <p className="lede">Real projects from homes around the Sacramento area.</p>
        </div>
        <div className="proj-grid">
          <div className="proj-stage">
            {PROJECTS.map((p, k) => (
              <img key={p.src} src={p.src} alt={p.t} className={k === i ? "active" : ""} loading={k === 0 ? "eager" : "lazy"} aria-hidden={k !== i} />
            ))}
          </div>
          <ul className="proj-list" role="tablist" aria-label="Projects" onKeyDown={onKey}>
            {PROJECTS.map((p, k) => (
              <li className="proj-item" key={p.t}>
                <button role="tab" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)} onMouseEnter={() => setI(k)}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <Reveal><h2>Three steps, no surprises.</h2></Reveal>
        <Reveal className="steps">
          {STEPS.map((s, k) => (
            <div className="step" key={s.t}>
              <span className="step-n">{k + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="why">
      <div className="wrap why-grid">
        <Reveal className="why-photo"><img src={IMG + "Kitchen-Image-3-scaled.jpeg"} alt="Rocklin kitchen with wood cabinets and exposed beams" loading="lazy" /></Reveal>
        <Reveal>
          <h2>Why homeowners call us back.</h2>
          <ul className="why-list">
            {WHY.map((w) => (<li key={w.t}><Check /><div><strong>{w.t}</strong><span>{w.d}</span></div></li>))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq">
      <div className="wrap faq-grid">
        <Reveal>
          <h2>Questions, answered.</h2>
          <p className="lede" style={{ marginTop: 20 }}>Something else? Call <a href={TEL}>{PHONE}</a>.</p>
        </Reveal>
        <div className="faq-list">
          {FAQS.map((f, k) => (
            <div className="faq-item" key={f.q}>
              <button className="faq-q" aria-expanded={open === k} aria-controls={`fa${k}`} onClick={() => setOpen(open === k ? -1 : k)}>
                {f.q}<Plus />
              </button>
              <div id={`fa${k}`} className="faq-a" hidden={open !== k}>{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Estimate() {
  const [v, setV] = useState({ name: "", phone: "", email: "", city: "", service: "", msg: "" });
  const [errs, setErrs] = useState({});
  const [state, setState] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!v.name.trim()) er.name = "Please add your name.";
    if (v.phone.replace(/\D/g, "").length < 10) er.phone = "Please add a 10-digit phone number.";
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) er.email = "That email doesn't look right.";
    if (!v.service) er.service = "Pick the service you need.";
    setErrs(er);
    if (Object.keys(er).length) return;
    setState("sending");
    // TODO: point this at your GoHighLevel form webhook, e.g.
    // await fetch("https://services.leadconnectorhq.com/hooks/XXXX", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(v) });
    await new Promise((r) => setTimeout(r, 700));
    setState("sent");
  };

  const F = ({ id, label, full, children }) => (
    <div className={`field ${full ? "full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {errs[id] && <span className="err" id={`${id}-e`}>{errs[id]}</span>}
    </div>
  );

  return (
    <section className="estimate on-slate" id="estimate">
      <div className="wrap est-grid">
        <Reveal>
          <h2>Tell us about your project.</h2>
          <p className="lede" style={{ marginTop: 20 }}>Free, written estimate. We'll reach out within one business day.</p>
          <div className="est-call">
            <span>Rather talk now?</span>
            <a href={TEL}>{PHONE}</a>
          </div>
        </Reveal>
        <form onSubmit={submit} noValidate>
          {state === "sent" ? (
            <div className="sent" role="status">
              <Check />
              <h3>Thanks, {v.name.split(" ")[0]}.</h3>
              <p className="small">We got your request and will call you soon.</p>
            </div>
          ) : (
            <>
              {F({ id: "name", label: "Name", children: <input id="name" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={!!errs.name} aria-describedby={errs.name ? "name-e" : undefined} /> })}
              {F({ id: "phone", label: "Phone", children: <input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} aria-invalid={!!errs.phone} aria-describedby={errs.phone ? "phone-e" : undefined} /> })}
              {F({ id: "email", label: "Email (optional)", children: <input id="email" type="email" autoComplete="email" value={v.email} onChange={set("email")} aria-invalid={!!errs.email} aria-describedby={errs.email ? "email-e" : undefined} /> })}
              {F({ id: "city", label: "City", children: <input id="city" autoComplete="address-level2" value={v.city} onChange={set("city")} /> })}
              {F({ id: "service", label: "Service", full: true, children: (
                <select id="service" value={v.service} onChange={set("service")} aria-invalid={!!errs.service} aria-describedby={errs.service ? "service-e" : undefined}>
                  <option value="">Choose one</option>
                  {SERVICES.map((s) => <option key={s.t}>{s.t}</option>)}
                  <option>Something else</option>
                </select>) })}
              {F({ id: "msg", label: "Project details (optional)", full: true, children: <textarea id="msg" value={v.msg} onChange={set("msg")} /> })}
              <button className="btn btn-primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Get my free estimate"}</button>
              <p className="form-note">No spam. We only use this to contact you about your project.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-logo"><img src={IMG + "VC-Builder-Attachment.png"} alt="VC Builder Inc" /></div>
            <p>General contractor serving Sacramento and surrounding communities.</p>
            <p style={{ marginTop: 10 }}>CA Lic. #972224</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{SERVICES.slice(0, 4).map((s) => <li key={s.t}><a href="#services">{s.t}</a></li>)}</ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={TEL}>{PHONE}</a></li>
              <li><a href="#estimate">Free estimate</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} VC Builder Inc. All rights reserved.</span>
          <a href="https://vcbuilderinc.com/privacy-policy/">Privacy policy</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <Why />
        <FAQ />
        <Estimate />
      </main>
      <Footer />
      <div className="callbar">
        <a className="btn btn-ghost" href={TEL}><Phone />Call</a>
        <a className="btn btn-primary" href="#estimate">Free estimate</a>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
