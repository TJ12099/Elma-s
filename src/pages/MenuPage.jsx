import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import { isCompactMenuSection } from "../lib/menuLayout";

function groupItems(items, notes) {
  const groups = [];
  items.forEach((item) => {
    const key = `${item.category}::${item.section}`;
    let group = groups.find((entry) => entry.key === key);
    if (!group) {
      group = {
        key,
        category: item.category,
        section: item.section,
        note: notes.get(key) || "",
        items: [],
      };
      groups.push(group);
    }
    group.items.push(item);
  });
  return groups;
}

export default function MenuPage({ content }) {
  const [params, setParams] = useSearchParams();
  const categories = content.categories || [];
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(categories[0]?.id || "");
  const sectionRefs = useRef(new Map());
  const scrollingRef = useRef(false);
  const pendingTab = useRef(params.get("tab"));
  const pendingCategoryScroll = useRef(null);

  const notes = useMemo(() => {
    const map = new Map();
    (content.sectionNotes || []).forEach((note) => {
      map.set(`${note.category}::${note.section}`, note.note);
    });
    return map;
  }, [content.sectionNotes]);

  const visible = useMemo(
    () => (content.items || []).filter((item) => !item.hidden),
    [content.items]
  );

  const categorySections = useMemo(() => {
    return categories
      .map((cat) => {
        const items = visible.filter((item) => item.category === cat.id);
        return {
          ...cat,
          count: items.length,
          groups: groupItems(items, notes),
        };
      })
      .filter((cat) => cat.count > 0);
  }, [categories, notes, visible]);

  const searching = query.trim().length > 0;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matched = visible.filter((item) =>
      [item.name, item.description, item.section, item.price].join(" ").toLowerCase().includes(q)
    );
    return groupItems(matched, notes);
  }, [notes, query, visible]);

  const scrollToCategory = useCallback((id) => {
    const node = sectionRefs.current.get(id);
    if (!node) return;
    scrollingRef.current = true;
    setActiveId(id);
    setParams({ tab: id }, { replace: true });
    const top = node.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
    window.setTimeout(() => {
      scrollingRef.current = false;
    }, 700);
  }, [setParams]);

  useEffect(() => {
    const tab = pendingTab.current;
    if (!tab || searching || categorySections.length === 0) return;
    if (!categorySections.some((cat) => cat.id === tab)) return;
    pendingTab.current = null;
    const node = sectionRefs.current.get(tab);
    if (!node) return;
    scrollingRef.current = true;
    setActiveId(tab);
    const top = node.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "auto" });
    window.setTimeout(() => {
      scrollingRef.current = false;
    }, 100);
  }, [categorySections, searching]);

  useEffect(() => {
    if (searching || !pendingCategoryScroll.current) return;
    const id = pendingCategoryScroll.current;
    pendingCategoryScroll.current = null;
    scrollToCategory(id);
  }, [searching, scrollToCategory]);

  useEffect(() => {
    if (searching || categorySections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollingRef.current) return;
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visibleEntries.length) return;
        const id = visibleEntries[0].target.getAttribute("data-category-id");
        if (id) setActiveId(id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.4] }
    );

    categorySections.forEach((cat) => {
      const node = sectionRefs.current.get(cat.id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [categorySections, searching]);

  function setSectionRef(id, node) {
    if (node) sectionRefs.current.set(id, node);
    else sectionRefs.current.delete(id);
  }

  return (
    <div className="menu-page">
      <section className="page-hero menu-hero">
        <Reveal>
          <p className="eyebrow">Menu</p>
          <h1>Find your favourite, then tuck in</h1>
          <p className="lede">
            Browse by category on the left, or search the whole menu. Prices match the current Elma's menu.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <label className="search search-wide">
            <span>Search the menu</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try waffle, bobotie, milkshake..."
            />
          </label>
        </Reveal>
      </section>

      <div className="menu-shell">
        <aside className="menu-sidebar" aria-label="Menu categories">
          <p className="menu-sidebar-title">Categories</p>
          <nav className="menu-sidebar-nav">
            {categorySections.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={cat.id === activeId ? "menu-sidebar-link active" : "menu-sidebar-link"}
                aria-current={cat.id === activeId ? "true" : undefined}
                onClick={() => {
                  if (searching) {
                    pendingCategoryScroll.current = cat.id;
                    setQuery("");
                    return;
                  }
                  scrollToCategory(cat.id);
                }}
              >
                <span>{cat.label}</span>
                <span className="menu-sidebar-count">{cat.count}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="menu-mobile-tabs" role="tablist" aria-label="Menu categories">
          {categorySections.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={cat.id === activeId}
              className={cat.id === activeId ? "menu-mobile-tab active" : "menu-mobile-tab"}
              onClick={() => {
                if (searching) {
                  pendingCategoryScroll.current = cat.id;
                  setQuery("");
                  return;
                }
                scrollToCategory(cat.id);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu-main">
          {searching ? (
            <section className="menu-search-results">
              {searchResults.length === 0 && (
                <p className="empty-note">Nothing matches that search. Try a shorter word.</p>
              )}
              {searchResults.map((group) => (
                <div key={group.key} className="menu-group">
                  <header>
                    <h3>{group.section}</h3>
                    <p className="group-cat">
                      {categories.find((entry) => entry.id === group.category)?.label}
                    </p>
                  </header>
                  <MenuItemList
                    items={group.items}
                    section={group.section}
                    image={categories.find((c) => c.id === group.category)?.image}
                    allowFeatured={false}
                  />
                </div>
              ))}
            </section>
          ) : (
            categorySections.map((cat) => (
              <section
                key={cat.id}
                id={`menu-cat-${cat.id}`}
                data-category-id={cat.id}
                ref={(node) => setSectionRef(cat.id, node)}
                className="menu-category-block"
              >
                <header className="menu-category-head">
                  {cat.image && (
                    <div className="menu-category-photo">
                      <img src={cat.image} alt="" />
                    </div>
                  )}
                  <div>
                    <h2>{cat.label}</h2>
                    <p>{cat.count} items</p>
                  </div>
                </header>

                {cat.groups.map((group) => (
                  <div key={group.key} className="menu-group">
                    <header>
                      <h3>{group.section}</h3>
                      {group.note && <p>{group.note}</p>}
                    </header>
                    <MenuItemList items={group.items} section={group.section} image={cat.image} />
                  </div>
                ))}
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function MenuItemList({ items, section, image, allowFeatured = true }) {
  if (isCompactMenuSection(section)) {
    return (
      <ul className="menu-compact-grid">
        {items.map((item) => (
          <li key={item.id} className="menu-compact-item">
            <div className="menu-compact-name">
              <span>{item.name}</span>
              {item.description && <small>{item.description}</small>}
            </div>
            <span className="menu-compact-price">{item.price}</span>
          </li>
        ))}
      </ul>
    );
  }

  const featured = allowFeatured && items.length === 1;

  return (
    <div className={featured ? "menu-card-grid menu-card-grid-featured" : "menu-card-grid"}>
      {items.map((item, index) => (
        <MenuCard key={item.id} item={item} image={image} delay={index * 35} featured={featured} />
      ))}
    </div>
  );
}

function MenuCard({ item, image, delay, featured = false }) {
  return (
    <Reveal className="menu-card-wrap" delay={delay}>
      <article className={featured ? "menu-card menu-card-featured" : "menu-card"}>
        {image && (
          <div className="menu-card-image">
            <img src={image} alt="" loading="lazy" />
          </div>
        )}
        <div className="menu-card-body">
          <div className="menu-card-top">
            <h4>{item.name}</h4>
            <span className="menu-card-price">{item.price}</span>
          </div>
          {item.description && <p>{item.description}</p>}
        </div>
      </article>
    </Reveal>
  );
}
