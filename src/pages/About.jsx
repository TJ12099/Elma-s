import { Link } from "react-router-dom";
import { about } from "../site";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <>
      <section className="page-hero page-hero-wide">
        <Reveal>
          <p className="eyebrow">About us</p>
          <h1>More to enjoy, since the mall was still full of rubble</h1>
          <p className="lede">{about.lead}</p>
        </Reveal>
      </section>

      <section className="story">
        <Reveal delay={80}>
          <img className="image-pop" src="/images/Frenchtoast1.jpg" alt="French toast on a plate" />
        </Reveal>
        <Reveal>
          <div>
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="value-grid">
        {about.values.map((value, index) => (
          <Reveal key={value.title} delay={index * 90}>
            <article className="promo-card-hover">
              <h2>{value.title}</h2>
              <p>{value.text}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="split split-flip">
        <Reveal delay={100}>
          <img className="image-pop" src="/images/Burgers7.jpg" alt="A burger with chips" />
        </Reveal>
        <Reveal>
          <div>
            <p className="eyebrow">The table</p>
            <h2>Something for everyone</h2>
            <p>
              Parents get the schnitzel and the coffee. Kids get a jolly meal and a waffle they can decorate. Someone always orders the milkshake.
            </p>
            <Link className="button button-lift" to="/menu">
              Browse the menu
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
