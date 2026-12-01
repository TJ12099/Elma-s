import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const emptyItem = (category) => ({
  id: crypto.randomUUID(),
  category,
  section: "",
  name: "",
  price: "",
  description: "",
  hidden: false,
});

const emptyPromo = () => ({
  id: crypto.randomUUID(),
  title: "",
  description: "",
  price: "",
  start: "",
  end: "",
  weekdays: [],
  hidden: false,
});

export default function Admin({ content }) {
  const [draft, setDraft] = useState(content);
  const [area, setArea] = useState("menu");
  const [category, setCategory] = useState(content.categories[0]?.id || "");
  const [search, setSearch] = useState("");
  const [password, setPassword] = useState(() => sessionStorage.getItem("elmas-editor") || "");
  const [status, setStatus] = useState("");
  const [newTab, setNewTab] = useState("");

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return draft.items.filter((item) => {
      if (!q && item.category !== category) return false;
      if (!q) return true;
      return [item.name, item.description, item.section, item.price].join(" ").toLowerCase().includes(q);
    });
  }, [category, draft.items, search]);

  function patchItem(id, patch) {
    setDraft((current) => ({
      ...current,
      items: current.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  function patchPromo(id, patch) {
    setDraft((current) => ({
      ...current,
      promotions: current.promotions.map((promo) => (promo.id === id ? { ...promo, ...patch } : promo)),
    }));
  }

  function toggleWeekday(id, day) {
    setDraft((current) => ({
      ...current,
      promotions: current.promotions.map((promo) => {
        if (promo.id !== id) return promo;
        const days = promo.weekdays || [];
        return {
          ...promo,
          weekdays: days.includes(day) ? days.filter((entry) => entry !== day) : [...days, day],
        };
      }),
    }));
  }

  async function save() {
    setStatus("Saving...");
    try {
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, content: draft }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 404) {
        setStatus("Saving works while this site is running on your computer with npm run dev.");
        return;
      }
      if (!response.ok) {
        setStatus(result.error || "Could not save.");
        if (response.status === 401) sessionStorage.removeItem("elmas-editor");
        return;
      }
      sessionStorage.setItem("elmas-editor", password);
      setStatus("Saved. The site is using these changes.");
    } catch {
      setStatus("Could not reach the editor. Start the site with npm run dev, then try again.");
    }
  }

  function addTab() {
    const label = newTab.trim();
    if (!label) return;
    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || crypto.randomUUID();
    if (draft.categories.some((entry) => entry.id === id)) {
      setStatus("That tab already exists.");
      return;
    }
    setDraft((current) => ({
      ...current,
      categories: [...current.categories, { id, label, image: "" }],
    }));
    setCategory(id);
    setNewTab("");
  }

  return (
    <div className="admin">
      <header className="admin-bar">
        <div>
          <p className="eyebrow">Staff editor</p>
          <h1>Update the menu</h1>
        </div>
        <Link to="/">Back to the site</Link>
      </header>
      <p className="admin-note">
        Changes save on this computer and show on the site straight away. The online sign-in can be connected later. The password is the word in the editor.password file. It starts as elmas.
      </p>

      <div className="admin-switch">
        {[
          ["menu", "Menu"],
          ["promotions", "Promotions"],
          ["hours", "Hours"],
        ].map(([id, label]) => (
          <button key={id} type="button" className={area === id ? "tab active" : "tab"} onClick={() => setArea(id)}>
            {label}
          </button>
        ))}
      </div>

      {area === "menu" && (
        <section className="admin-panel">
          <div className="admin-tools">
            <label>
              Tab
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {draft.categories.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Search
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a dish" />
            </label>
            <button type="button" className="button" onClick={() => setDraft((current) => ({ ...current, items: [emptyItem(category), ...current.items] }))}>
              Add item
            </button>
          </div>
          <div className="admin-tools">
            <label>
              New tab
              <input value={newTab} onChange={(event) => setNewTab(event.target.value)} placeholder="For example, Soups" />
            </label>
            <button type="button" className="button button-ghost" onClick={addTab}>
              Add tab
            </button>
          </div>
          <div className="editor-list">
            {items.map((item) => (
              <details key={item.id} className="editor-card" open={!item.name}>
                <summary>
                  <span>{item.name || "New item"}</span>
                  <span>{item.price}</span>
                </summary>
                <div className="editor-fields">
                  <label>
                    Name
                    <input value={item.name} onChange={(event) => patchItem(item.id, { name: event.target.value })} />
                  </label>
                  <label>
                    Price
                    <input value={item.price} onChange={(event) => patchItem(item.id, { price: event.target.value })} />
                  </label>
                  <label>
                    Section
                    <input value={item.section} onChange={(event) => patchItem(item.id, { section: event.target.value })} />
                  </label>
                  <label>
                    Tab
                    <select value={item.category} onChange={(event) => patchItem(item.id, { category: event.target.value })}>
                      {draft.categories.map((entry) => (
                        <option key={entry.id} value={entry.id}>
                          {entry.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="wide">
                    Description
                    <textarea rows={3} value={item.description} onChange={(event) => patchItem(item.id, { description: event.target.value })} />
                  </label>
                  <label className="check">
                    <input type="checkbox" checked={item.hidden} onChange={(event) => patchItem(item.id, { hidden: event.target.checked })} />
                    Hide from the menu
                  </label>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setDraft((current) => ({ ...current, items: current.items.filter((entry) => entry.id !== item.id) }))}
                  >
                    Delete item
                  </button>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {area === "promotions" && (
        <section className="admin-panel">
          <button type="button" className="button" onClick={() => setDraft((current) => ({ ...current, promotions: [emptyPromo(), ...current.promotions] }))}>
            Add promotion
          </button>
          <div className="editor-list">
            {draft.promotions.map((promo) => (
              <article key={promo.id} className="editor-card promo-editor">
                <label>
                  Title
                  <input value={promo.title} onChange={(event) => patchPromo(promo.id, { title: event.target.value })} />
                </label>
                <label>
                  Price
                  <input value={promo.price} onChange={(event) => patchPromo(promo.id, { price: event.target.value })} />
                </label>
                <label className="wide">
                  Description
                  <textarea rows={3} value={promo.description} onChange={(event) => patchPromo(promo.id, { description: event.target.value })} />
                </label>
                <label>
                  Start date
                  <input type="date" value={promo.start || ""} onChange={(event) => patchPromo(promo.id, { start: event.target.value })} />
                </label>
                <label>
                  End date
                  <input type="date" value={promo.end || ""} onChange={(event) => patchPromo(promo.id, { end: event.target.value })} />
                </label>
                <fieldset>
                  <legend>Show on these days</legend>
                  <div className="day-picks">
                    {weekdays.map((day) => (
                      <label key={day}>
                        <input
                          type="checkbox"
                          checked={(promo.weekdays || []).includes(day)}
                          onChange={() => toggleWeekday(promo.id, day)}
                        />
                        {day.slice(0, 3)}
                      </label>
                    ))}
                  </div>
                  <p className="form-hint">Leave the days empty to show it every day inside the dates. Leave the dates empty to keep a weekly special going.</p>
                </fieldset>
                <label className="check">
                  <input type="checkbox" checked={!!promo.hidden} onChange={(event) => patchPromo(promo.id, { hidden: event.target.checked })} />
                  Hide this promotion
                </label>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setDraft((current) => ({ ...current, promotions: current.promotions.filter((entry) => entry.id !== promo.id) }))}
                >
                  Delete promotion
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {area === "hours" && (
        <section className="admin-panel hours-editor">
          <p>The printed menu did not list trading hours, so these start blank. Type them here, for example 8:00 – 17:00.</p>
          {draft.hours.map((row) => (
            <label key={row.id}>
              {row.label}
              <input
                value={row.value}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    hours: current.hours.map((entry) => (entry.id === row.id ? { ...entry, value: event.target.value } : entry)),
                  }))
                }
                placeholder="8:00 – 17:00"
              />
            </label>
          ))}
        </section>
      )}

      <div className="save-bar">
        <label>
          Editor password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        <button type="button" className="button" onClick={save}>
          Save changes
        </button>
        {status && <p>{status}</p>}
      </div>
    </div>
  );
}
