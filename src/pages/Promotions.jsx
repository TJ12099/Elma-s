import { Link } from "react-router-dom";
import { currentPromotions, johannesburgWeekday, promoWhen } from "../lib/promos";
import Reveal from "../components/Reveal";

export default function Promotions({ content }) {
  const promos = currentPromotions(content.promotions);
  const today = johannesburgWeekday();

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <p className="eyebrow">Promotions</p>
          <h1>What is on today</h1>
          <p className="lede">
            {today}. Deals show up here on the days they run, and dated specials disappear on their own after the end date.
          </p>
        </Reveal>
      </section>
      {promos.length ? (
        <section className="promo-board">
          {promos.map((promo, index) => (
            <Reveal key={promo.id} delay={index * 90}>
              <article className="promo-feature promo-card-hover">
                <p className="eyebrow">{promoWhen(promo)}</p>
                <h2>{promo.title}</h2>
                <p>{promo.description}</p>
                <strong>{promo.price}</strong>
              </article>
            </Reveal>
          ))}
        </section>
      ) : (
        <section className="band">
          <Reveal>
            <p className="empty-note">Nothing extra is posted for today. The full menu is still worth a wander.</p>
            <Link className="button button-lift" to="/menu">
              Open the menu
            </Link>
          </Reveal>
        </section>
      )}
    </>
  );
}
