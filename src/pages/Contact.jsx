import { useState } from "react";
import { site } from "../site";
import HoursList from "../components/HoursList";
import Reveal from "../components/Reveal";

export default function Contact({ content }) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [error, setError] = useState("");
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`;
  const hours = content.hours || [];

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please add your name and a message.");
      return;
    }
    setError("");
    const body = `Name: ${form.name.trim()}\nPhone: ${form.phone.trim() || "Not given"}\n\n${form.message.trim()}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Message from the Elma's website")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1>Come say hello</h1>
          <p className="lede">We are at Mayville Mall. Call, email, or send a note and we will get back to you.</p>
        </Reveal>
      </section>

      <section className="contact-grid">
        <Reveal>
          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input name="name" value={form.name} onChange={update} autoComplete="name" />
            </label>
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={update} autoComplete="tel" />
            </label>
            <label>
              Message
              <textarea name="message" rows={6} value={form.message} onChange={update} />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="button button-lift" type="submit">
              Email Elma's
            </button>
            <p className="form-hint">
              This opens your email app with the message ready to send to {site.email}. A send button on the site itself can be connected later.
            </p>
          </form>
        </Reveal>

        <Reveal delay={100}>
          <aside className="contact-card">
            <h2>Visit</h2>
            {site.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>
              <a href={site.phoneHref}>{site.phone}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <h2>Hours</h2>
            <HoursList hours={hours} />
            {!hours.some((row) => row.value?.trim()) && <p>Call us for today's hours.</p>}
            <h2>Also handy</h2>
            <p>Partnered with Mr D for delivery.</p>
            <p>Function platters are available on request.</p>
          </aside>
        </Reveal>
      </section>

      <Reveal>
        <section className="map-wrap">
          <iframe title="Map showing Elma's at Mayville Mall" src={mapSrc} loading="lazy" />
        </section>
      </Reveal>
    </>
  );
}
