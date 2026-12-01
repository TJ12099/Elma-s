import { Link } from "react-router-dom";
import { site } from "../site";
import { currentPromotions, johannesburgWeekday, promoWhen } from "../lib/promos";
import Reveal from "../components/Reveal";

const explore = [
  { label: "Breakfast", tab: "breakfast", image: "/images/Breakfast.jpg", tag: "Start your day" },
  { label: "Burgers", tab: "burgers", image: "/images/Burgers4.jpg", tag: "Stacked & saucy" },
  { label: "Waffles & sweet", tab: "sweet", image: "/images/Waffle4.jpg", tag: "Treat yourself" },
  { label: "Kiddies", tab: "kiddies", image: "/images/Waffle1.jpg", tag: "Jolly meals" },
  { label: "Milkshakes", tab: "cold", image: "/images/Milkshake4.jpg", tag: "Ice cold" },
  { label: "Weekday specials", tab: "specials", image: "/images/Burgers2.jpg", tag: "Save today" },
];

const occasions = [
  {
    title: "Lazy Sunday breakfast",
    text: "Eggs, bacon, coffee and a table that does not rush you out the door.",
    image: "/images/Frenchtoast2.jpg",
  },
  {
    title: "Family lunch catch-up",
    text: "Burgers, baskets to share, and something sweet for the kids.",
    image: "/images/Burgers7.jpg",
  },
  {
    title: "Birthdays & get-togethers",
    text: "Platters on request. Tell us about the occasion and we will help you set the table.",
    image: "/images/Wrap1.jpg",
  },
];

const features = [
  { icon: "tag", title: "Value for money", text: "Generous plates and weekday specials that stretch further." },
  { icon: "smile", title: "Friendly service", text: "Regulars and first-timers get the same warm welcome." },
  { icon: "sparkle", title: "Quality & clean", text: "Good food, served somewhere you are happy to bring the family." },
  { icon: "heart", title: "Made for families", text: "Jolly meals, big platters and something for every age." },
];

const iconPaths = {
  tag: (
    <>
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
    </>
  ),
  sparkle: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />,
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  truck: (
    <>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  ),
};

function Icon({ name }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function DecoDivider() {
  return (
    <div className="deco-divider" aria-hidden="true">
      <span />
      <Icon name="heart" />
      <span />
    </div>
  );
}

function SectionTitle({ kicker, title, children }) {
  return (
    <div className="section-title">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      <DecoDivider />
      {children}
    </div>
  );
}

export default function Home({ content }) {
  const today = johannesburgWeekday();
  const promos = currentPromotions(content.promotions);
  const featured = promos[0];
  const categoryCount = (content.categories || []).length;
  const openHours = (content.hours || []).filter((row) => row.value?.trim()).slice(0, 2);

  return (
    <div className="home">
      <section className="hero hero-dynamic hero-home">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-blob hero-blob-a" />
          <span className="hero-blob hero-blob-b" />
          <span className="hero-blob hero-blob-c" />
        </div>
        <div className="hero-copy hero-enter">
          <Reveal>
            <p className="eyebrow">Mayville Mall · Pretoria · Since 1992</p>
            <h1 className="hero-title">
              <span>Real food,</span>
              <span className="hero-title-accent">
                {site.motto} <span className="spark">*</span>
              </span>
            </h1>
            <DecoDivider />
            <p className="lede">
              Real breakfasts, stacked burgers, waffles and milkshakes. A neighbourhood table where there is always a little extra on the plate.
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>32+</strong>
                <span>Years in Mayville</span>
              </div>
              <div className="hero-stat">
                <strong>271</strong>
                <span>Menu favourites</span>
              </div>
              <div className="hero-stat">
                <strong>Family</strong>
                <span>All ages welcome</span>
              </div>
            </div>
            <div className="hero-actions">
              <Link className="button button-lift" to="/menu">
                See the menu
              </Link>
              <Link className="button button-navy button-lift" to="/contact">
                Come visit
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src="/images/Burgers1.jpg" alt="" />
        </div>
      </section>

      <section className="home-features">
        <Reveal>
          <div className="home-features-card">
            {features.map((feature) => (
              <article key={feature.title} className="home-feature">
                <span className="home-feature-icon">
                  <Icon name={feature.icon} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {featured && (
        <section className="home-spotlight">
          <Reveal>
            <div className="home-spotlight-inner">
              <div className="home-spotlight-copy">
                <p className="eyebrow eyebrow-light">{today} · On now</p>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <strong>{featured.price}</strong>
                <p className="home-spotlight-when">{promoWhen(featured)}</p>
                <Link className="button button-lift button-light" to="/promotions">
                  All promotions
                </Link>
              </div>
              <div className="home-spotlight-photo">
                <img src="/images/Burgers4.jpg" alt="" loading="lazy" />
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <section className="home-explore section">
        <Reveal>
          <SectionTitle kicker="Explore the menu" title="Pick your craving" />
        </Reveal>
        <div className="home-explore-grid">
          {explore.map((tile, index) => (
            <Reveal key={tile.tab} delay={index * 70}>
              <Link className="home-tile" to={`/menu?tab=${tile.tab}`}>
                <img src={tile.image} alt="" loading="lazy" />
                <div className="home-tile-overlay">
                  <span className="home-tile-tag">{tile.tag}</span>
                  <h3>{tile.label}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="section-cta">
            <Link className="button button-navy button-lift" to="/menu">
              See the full menu
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="band">
        <Reveal>
          <div className="section-head">
            <h2>Today at Elma's</h2>
            <p>{today}</p>
          </div>
        </Reveal>
        {promos.length ? (
          <div className="promo-grid">
            {promos.map((promo, index) => (
              <Reveal key={promo.id} delay={index * 80}>
                <article className="promo-card promo-card-hover">
                  <p className="eyebrow">{promoWhen(promo)}</p>
                  <h3>{promo.title}</h3>
                  <p>{promo.description}</p>
                  <strong>{promo.price}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <p className="empty-note">
              No extra special posted for today. The regular menu is full of family favourites.
            </p>
          </Reveal>
        )}
        <Reveal delay={100}>
          <Link className="text-link" to="/promotions">
            All promotions
          </Link>
        </Reveal>
      </section>

      <section className="home-gather section">
        <Reveal>
          <SectionTitle kicker="Life's better together" title="Made for sharing, built for families">
            <p className="lede">
              Whether it is a quick bite after shopping, a kiddies treat, or a long catch-up over coffee — Elma's is the table you keep coming back to.
            </p>
          </SectionTitle>
        </Reveal>
        <div className="home-occasion-grid">
          {occasions.map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <article className="home-occasion-card">
                <img src={item.image} alt="" loading="lazy" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="home-bento section">
        <Reveal>
          <SectionTitle kicker="Real plates, no filters needed" title="From the Elma's kitchen" />
        </Reveal>
        <div className="home-bento-grid">
          <Reveal className="home-bento-a" delay={0}>
            <figure>
              <img src="/images/Omelette1.jpg" alt="Colourful omelette" loading="lazy" />
            </figure>
          </Reveal>
          <Reveal className="home-bento-b" delay={60}>
            <figure>
              <img src="/images/Milkshake2.jpg" alt="Milkshake" loading="lazy" />
            </figure>
          </Reveal>
          <Reveal className="home-bento-c" delay={120}>
            <figure>
              <img src="/images/Sundae1.jpg" alt="Sundae dessert" loading="lazy" />
            </figure>
          </Reveal>
          <Reveal className="home-bento-d" delay={180}>
            <figure>
              <img src="/images/Chicken_Strips3.jpg" alt="Chicken strips" loading="lazy" />
            </figure>
          </Reveal>
          <Reveal className="home-bento-e" delay={240}>
            <figure>
              <img src="/images/Cocktail7.jpg" alt="Cocktail" loading="lazy" />
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="home-about">
        <Reveal>
          <div className="home-about-card">
            <div className="home-about-photo">
              <img src="/images/Frenchtoast1.jpg" alt="French toast on a plate" loading="lazy" />
            </div>
            <div className="home-about-copy">
              <p className="section-kicker section-kicker-light">Since 1992</p>
              <h2>The neighbourhood table</h2>
              <p>
                Elma Read opened in Mayville Mall when the mall was still full of rubble. More than thirty years later, Elma's is still about fair prices, friendly service, and food worth coming back for.
              </p>
              <p className="home-about-script">Good food. Good service. {site.motto}.</p>
              <Link className="button button-lift" to="/about">
                Our story
              </Link>
            </div>
            <ul className="home-about-stats">
              <li>
                <strong>1992</strong>
                <span>First opened in Mayville Mall</span>
              </li>
              <li>
                <strong>2007</strong>
                <span>Became Elma's</span>
              </li>
              <li>
                <strong>{categoryCount}</strong>
                <span>Menu categories to explore</span>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="home-info">
        <Reveal>
          <div className="home-info-bar">
            <div className="home-info-item">
              <Icon name="truck" />
              <div>
                <h3>Delivery</h3>
                <p>Order through Mr D</p>
              </div>
            </div>
            <div className="home-info-item">
              <Icon name="clock" />
              <div>
                <h3>Opening hours</h3>
                {openHours.length ? (
                  openHours.map((row) => (
                    <p key={row.id}>
                      {row.label}: {row.value}
                    </p>
                  ))
                ) : (
                  <p>Call us for today's hours</p>
                )}
              </div>
            </div>
            <div className="home-info-item">
              <Icon name="pin" />
              <div>
                <h3>Location</h3>
                <p>{site.addressLines[0]}</p>
                <p>{site.addressLines[1]}</p>
              </div>
            </div>
            <div className="home-info-item">
              <Icon name="phone" />
              <div>
                <h3>Call us</h3>
                <p>
                  <a href={site.phoneHref}>{site.phone}</a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
