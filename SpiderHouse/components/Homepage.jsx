import { useMemo, useState } from "react";
import Header from "./Header.jsx";
import LoginPage from "./Login.jsx";
import "./Homepage.css";

/* Spider House Solutions – homepage
   Palette: #161616 #fcf8f1 #ffc347 #ff9e1c #c94c09 #7a2e0c
   Put logo.png in your /public folder (used in the footer). */

/* Small house-and-web mark for the nav */
function Mark({ size = 50 }) {
  return (
    <img src="/spiderhouse_homeonly.jpg" alt="Spider House Solutions" width={size} height={size} />
  );
}

/* The hero web: spokes + sagging rings, drawn on load, with a spider lowering in */
function Web() {
  const { spokes, rings } = useMemo(() => {
    const cx = 300, cy = 300, n = 9, R = 270;
    const pt = (i, r) => {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    };
    const spokes = Array.from({ length: n }, (_, i) => `M${cx} ${cy}L${pt(i, R).join(" ")}`);
    const rings = [0.2, 0.38, 0.56, 0.75, 0.95].map((k) => {
      let d = "";
      for (let i = 0; i <= n; i++) {
        const [x, y] = pt(i % n, R * k);
        if (i === 0) { d += `M${x} ${y}`; continue; }
        const [mx, my] = pt(i - 0.5, R * k * 0.9); // pull midpoint inward = sag
        d += `Q${mx} ${my} ${x} ${y}`;
      }
      return d;
    });
    return { spokes, rings };
  }, []);

  return (
    <svg className="web" viewBox="0 0 600 600" role="img" aria-label="A spider web with a small spider hanging in it">
      {spokes.map((d, i) => (
        <path key={i} d={d} pathLength="1" className="thread spoke" style={{ animationDelay: `${i * 0.08}s` }} />
      ))}
      {rings.map((d, i) => (
        <path key={i} d={d} pathLength="1" className="thread ring" style={{ animationDelay: `${0.7 + i * 0.25}s` }} />
      ))}
      <g className="drop">
        <line x1="300" y1="-120" x2="300" y2="318" stroke="#fcf8f1" strokeWidth="1.2" />
        <ellipse cx="300" cy="332" rx="11" ry="14" fill="#c94c09" />
        <circle cx="300" cy="316" r="6" fill="#c94c09" />
        {[-1, 1].map((s) =>
          [0, 1, 2, 3].map((j) => (
            <path key={`${s}${j}`} d={`M${300 + s * 8} ${322 + j * 5}q${s * 14} ${-8 + j * 4} ${s * 22} ${6 + j * 8}`}
              stroke="#c94c09" strokeWidth="2" fill="none" strokeLinecap="round" />
          ))
        )}
      </g>
    </svg>
  );
}

const services = [
  ["Business websites", "A clear, fast site that tells people who you are, what you do and how to get in touch.", "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80"],
  ["Online Tools", "Rotas, online booking, forms, calculators, and other tools to make your business run smoothly.", "https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=1200&q=80"],
  ["Redesigns", "Keep what works, fix what doesn’t. We rebuild slow or dated sites without losing your original plan.", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"],
  ["Care plans + Hosting", "Hosting, updates, backups and small edits each month, so your site never goes stale.", "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"],
];

const steps = [
  ["Talk", "A free call to learn about your business and your customers."],
  ["Plan", "We agree pages, features, timeline and budget."],
  ["Build", "You see a working version early and give feedback as we go."],
  ["Launch", "We go live, check everything, and stay on hand afterwards."],
];

export default function Homepage() {
  const [sent, setSent] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedService, setSelectedService] = useState(0);

  const handleHeaderClick = (e) => {
    const item = e.target.closest("a, button, [role='button']");
    if (!item) return;

    const href = item.getAttribute("href") || "";
    const label = [
      item.textContent,
      item.getAttribute("aria-label"),
      item.getAttribute("title"),
      href,
    ].filter(Boolean).join(" ").toLowerCase();
    const isAccount = /\baccount\b/.test(label) || /(^|[/?#])account([/?#]|$)/.test(href.toLowerCase());

    setShowLogin(isAccount);
    if (isAccount) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) throw new Error("Unable to submit form");
      setSent(true);
    } catch (error) {
      alert("Sorry, there was a problem sending your enquiry. Please try again.");
    }
  };

  return (
    <>
    <head>
      <title>Spider House | Home</title>
      <link
        rel="icon"
        type="image/svg+xml"
        sizes="any"
        href="/spiderhouse_homeonly.svg"
        media="(prefers-color-scheme: light)"
      />
      <link
        rel="icon"
        type="image/svg+xml"
        sizes="any"
        href="/spiderhouse_homeonly_light.svg"
        media="(prefers-color-scheme: dark)"
      />
    </head>

    <div className="sh">
      <div className="wrap" style={showLogin ? { padding: 0 } : undefined}>
        <div onClickCapture={handleHeaderClick}>
          <Header />
        </div>
        {showLogin ? <LoginPage /> : <header className="hero" id="top">
          <div>
            <h1>Getting you on the Web.</h1>
            <p>Spider House Solutions designs and builds websites for small businesses. Fixed prices, plain language, and a site you’re proud to send people to.</p>
            <div className="row">
              <a href="#contact" className="btn solid">Start your project</a>
              <a href="#services" className="btn line">See what we build</a>
            </div>
          </div>
          <Web />
        </header>}
      </div>

      {!showLogin && <>
      <section className="section" id="services">
        <div className="wrap">
          <h2>Everything your website needs under one roof.</h2>
          <p className="lead">One small team from first sketch to launch day, and beyond.</p>
          <div className="services" role="radiogroup" aria-label="Website services">
							{services.map(([t, d, image], i) => {
                const isSelected = selectedService === i;
                return (
								<div className={`svc${isSelected ? " selected" : ""}`} key={t}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-expanded={isSelected}
                    aria-controls={`service-details-${i}`}
                    className="service-toggle"
                    onClick={() => setSelectedService(i)}
                    style={{ background: "none", border: 0, color: "inherit", cursor: "pointer", font: "inherit", padding: 0, textAlign: "left", width: "100%" }}
                  >
									<h3>{t}</h3>
                  </button>
                  {isSelected && (
                    <div id={`service-details-${i}`} className="service-details">
                      <img src={image} alt={`${t} service`} loading="lazy" style={{ width: "100%", height: "190px", objectFit: "cover", borderRadius: "8px", margin: "12px 0" }} />
                      <p>{d}</p>
                    </div>
                  )}
								</div>
								);
							})}
          </div>
        </div>
      </section>

      <section className="section band" id="process">
        <div className="wrap">
          <h2>Four steps from idea to live site.</h2>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li className="step" key={t}>
                <div className="dot">{i + 1}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="wrap contact">
          <div>
            <h2>Tell us about your project.</h2>
            <p className="lead">Share a few details and we’ll reply within three working days with next steps and a rough price.</p>
          </div>
          {sent ? (
            <div className="ok" role="status">Thanks — your enquiry has been sent. We’ll reply within three working days.</div>
          ) : (
            <form name="website-enquiry" method="POST" data-netlify="true" onSubmit={submit}>
              <input type="hidden" name="form-name" value="website-enquiry" />
              <label className="field">Company<input name="company" required autoComplete="organization" /></label>
              <label className="field">Your name<input name="name" required autoComplete="name" /></label>
              <label className="field">Email<input name="email" type="email" required autoComplete="email" /></label>
              <label className="field">What do you need?<textarea name="message" rows="4" required /></label>
              <button type="submit" className="btn solid">Send message</button>
            </form>
          )}
        </div>
      </section>
      </>}

      <footer>
        <div className="wrap">
          <img src="/SpiderHouseSol_logo.png" alt="Spider House Solutions – Web Development" />
          <small>© {new Date().getFullYear()} Spider House Solutions</small>
        </div>
      </footer>
    </div>
    </>
  );
}
