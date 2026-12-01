import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { site } from "../site";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/promotions", label: "Promotions" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { href: site.facebook, label: "Facebook", abbr: "f" },
  { href: site.instagram, label: "Instagram", abbr: "ig" },
  { href: site.tiktok, label: "TikTok", abbr: "tt" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();

  function handleNewsletter(event) {
    event.preventDefault();
    const email = new FormData(event.target).get("email")?.toString().trim();
    if (!email) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Elma's updates")}&body=${encodeURIComponent(`Please add me to news and specials.\n\nEmail: ${email}`)}`;
  }

  return (
    <div className="site">
      <div className="site-bg" aria-hidden="true">
        <span className="site-blob site-blob-orange-a" />
        <span className="site-blob site-blob-blue-a" />
        <span className="site-blob site-blob-orange-b" />
        <span className="site-blob site-blob-blue-b" />
        <span className="site-blob site-blob-orange-c" />
      </div>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="utility">
        <p>{site.addressLines[0]}, Pretoria</p>
        <a href={site.phoneHref}>{site.phone}</a>
      </div>
      <header className="header">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/images/Logo1.png" alt="Elma's" />
        </NavLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <a className="nav-call" href={site.phoneHref} onClick={() => setOpen(false)}>
            Call us
          </a>
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-cta">
          <h2>
            Come say <span>hello</span> there
          </h2>
          <Link className="footer-cta-btn" to="/contact">
            <span>Contact us now</span>
            <span className="footer-cta-icon" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <hr className="footer-rule" />

        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-logo-row">
              <img src="/images/Logo2.png" alt={site.name} />
            </div>
            <p>
              Family restaurant at Mayville Mall. Good food, fair prices, and a welcome that feels like coming home.{" "}
              {site.motto}.
            </p>
            <div className="footer-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-social"
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.abbr}
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-nav-col" aria-label="Footer navigation">
            <h3>Navigation</h3>
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact-col">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href="https://www.elmas.co.za">www.elmas.co.za</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>{site.addressLines.join(", ")}</li>
            </ul>
          </div>

          <div className="footer-news-col">
            <h3>Get the latest specials</h3>
            <form className="footer-news-form" onSubmit={handleNewsletter}>
              <label className="visually-hidden" htmlFor="footer-email">
                Email address
              </label>
              <input id="footer-email" name="email" type="email" placeholder="Email address" required />
              <button type="submit" aria-label="Send">
                ➤
              </button>
            </form>
            <p className="footer-news-hint">We will reply from {site.email}. No spam, just Elma's news.</p>
          </div>
        </div>

        <hr className="footer-rule" />

        <div className="footer-bottom">
          <p>
            Copyright © {year} <strong>{site.name}</strong>. All rights reserved.
          </p>
          <p className="footer-bottom-links">
            <Link to="/contact">Contact</Link>
            <span aria-hidden="true">|</span>
            <NavLink to="/admin">Staff editor</NavLink>
          </p>
        </div>
      </footer>
    </div>
  );
}
