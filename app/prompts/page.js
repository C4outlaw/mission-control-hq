"use client";
import { useState, useEffect, useRef } from "react";
import { PACKS, availableExtras, BASE } from "../../lib/prompt-packs";
import "./packs.css";

const money = (cents) => "$" + (cents / 100).toFixed(2);
const productUrl = (id) => "/prompts?pack=" + encodeURIComponent(id);
// Preserve the original catalogue order for legacy checkout and fulfilment.
const shelf = [...PACKS].sort((a, b) => (b.posted || "").localeCompare(a.posted || ""));

function PackCover({ item, eager = false }) {
  const loading = eager ? "eager" : "lazy";
  if (!item.strip) return (
    <img src={item.cover.replace(/-academy-v3\.jpg$/, "-academy-v3.webp")}
      alt="" width="720" height="960" loading={loading} />
  );
  return (
    <span className="episodeCase">
      <img src={item.cover.replace(/\.jpg$/, ".webp")} width="600" height="800" alt="" loading={loading} />
      <img src={item.strip} width="108" height="768" alt="" loading={loading} />
      <span>Prompt pack <time dateTime={item.posted.slice(0, 10)}>{item.posted.slice(0, 10)}</time></span>
    </span>
  );
}
export default function PromptsPage() {
  const [selected, select] = useState(null);
  const [query, search] = useState("");
  const searchBox = useRef(null);
  const [group, setGroup] = useState("All");
  const [amount, setAmount] = useState(String(BASE.defaultAmount / 100));
  const [picked, setPicked] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  function reset(id) {
    select(id);
    setAmount(String(BASE.defaultAmount / 100));
    setPicked([]);
    setError("");
    setCopied("");
  }
  useEffect(() => {
    // Keep text entered into the server-rendered field before React was ready.
    if (searchBox.current) search(searchBox.current.value);
    function sync() {
      reset(new URLSearchParams(window.location.search).get("pack"));
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const pack = PACKS.find((p) => p.id === selected);
  const results = shelf.filter((p) =>
    (group === "All" || (group === "Episodes" ? p.watch : !p.watch)) &&
    [p.subject, p.tagline, p.name, p.id, p.watch]
      .join(" ")
      .normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
      .includes(query.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()),
  );
  const cents = Math.round(Number(amount) * 100);
  const total =
    cents +
    (pack ? availableExtras(pack) : []).reduce((n, a) => n + (picked.includes(a.id) ? a.price : 0), 0);
  function choose(e, id) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.pushState(null, "", id ? productUrl(id) : "/prompts");
    reset(id);
    window.scrollTo(0, 0);
  }
  async function buy(e) {
    e.preventDefault();
    if (!pack || busy || !Number.isSafeInteger(cents) || cents < BASE.minAmount)
      return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId: pack.id,
          amount: cents,
          addons: picked,
        }),
      });
      const data = await r.json();
      if (!r.ok || !data.url)
        throw Error("Checkout could not start. Please try again.");
      window.location.assign(data.url);
    } catch {
      setError("Checkout could not start. Please try again.");
      setBusy(false);
    }
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied("Pack link copied");
    } catch {
      setCopied("Copy the address from your browser to share this pack.");
    }
  }
  return (
    <div className="packShop">
      <main>
        {!pack ? (
          <>
            <div className="packIntro">
              <h1>Prompt <em>packs</em></h1>
              <a className="trial" href="/academy#resources">Try a free prompt →</a>
            </div>
            <p>From {money(BASE.minAmount)} USD · Private download by email</p>
            {selected && (
              <p role="alert">
                That pack is unavailable. Choose an available pack below.
              </p>
            )}
            <div className="findPack">
              <input
                className="search"
                type="search"
                placeholder="Search by video title or artist"
                aria-label="Search by video title or artist"
                ref={searchBox}
                defaultValue={query}
                onChange={(e) => search(e.target.value)}
              />
              <div className="packGroups" role="group" aria-label="Pack type">
                {["All", "Episodes", "Guides & artists"].map(g => (
                  <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>
                ))}
              </div>
            </div>
            <div className="packGrid">
              {results.map((p, index) => (
                <a
                  className="product"
                  key={p.id}
                  href={productUrl(p.id)}
                  onClick={(e) => choose(e, p.id)}
                >
                  <PackCover item={p} eager={index < 3} />
                  <div>
                    <small>{p.metric || p.shots + " shots"}</small>
                    <h2>{p.subject}</h2>
                    <p>{p.tagline}</p>
                    <b>From {money(BASE.minAmount)} →</b>
                  </div>
                </a>
              ))}
            </div>
            {!results.length && (
              <p role="status">
                No matching pack yet.{" "}
                <button onClick={() => {
                  searchBox.current.value = "";
                  search("");
                  setGroup("All");
                  searchBox.current.focus();
                }}>Show all packs</button>
              </p>
            )}
          </>
        ) : (
          <>
            <a href="/prompts" onClick={(e) => choose(e, null)}>
              ← All prompt packs
            </a>
            <div className="purchase">
              <div>
                <PackCover item={pack} eager />
                {pack.watch && <a className="trial" href={pack.watch} target="_blank" rel="noopener noreferrer">Watch the original on YouTube ↗</a>}
              </div>
              <section>
                <small>THE LOST JAMAICAN · DIGITAL DOWNLOAD</small>
                <h1>{pack.subject}</h1>
                <p>{pack.watch ? pack.tagline + ". Make a 16-second adaptation with text, image and video tools. Credits and source footage are separate." : pack.blurb}</p>
                {pack.practice && <p><b>Start here</b> · Includes a copyable text exercise, an example to try and a checklist for reviewing the result. AI tools and credits are separate.</p>}
                {pack.includes && (
                  <ul>
                    {pack.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <button className="sharePack" onClick={share}>Copy pack link</button>{" "}
                <span role="status">{copied}</span>
                <form onSubmit={buy}>
                  <label>
                    Your price in USD · {money(BASE.minAmount)} minimum
                    <input
                      required
                      type="number"
                      min={BASE.minAmount / 100}
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </label>
                  <details>
                    <summary>
                      Optional extras · {picked.length} selected
                    </summary>
                    {availableExtras(pack).map((a) => (
                      <label key={a.id}>
                        <input
                          type="checkbox"
                          checked={picked.includes(a.id)}
                          onChange={(e) =>
                            setPicked(
                              e.target.checked
                                ? [...picked, a.id]
                                : picked.filter((id) => id !== a.id),
                            )
                          }
                        />
                        {a.name} +{money(a.price)}
                        <p>{a.blurb}</p>
                      </label>
                    ))}
                  </details>
                  <button
                    className="buy"
                    disabled={busy || cents < BASE.minAmount}
                  >
                    {busy ? "Opening Stripe…" : "Checkout · " + money(total)}
                  </button>
                  {error && <p role="alert">{error}</p>}
                  <p>
                    Stripe checkout · Your download link arrives by email after
                    payment. Links last 72 hours. {pack.commercialIncluded ? "Commercial content is covered under the included pack terms." : "The base price covers your own channels."}
                  </p>
                </form>
                <p>
                  These packs teach the production method. Bring your own
                  cleared references for real people and label illustrated
                  reconstructions.
                </p>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
