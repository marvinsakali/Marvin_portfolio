import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Link2, Pause, Play, RotateCcw, Search, X } from "lucide-react";
import AtlasMap from "../components/AtlasMap";
import { TYPE_META, formatCoords, formatDate } from "../lib/atlas";
import { records, recordPath } from "../lib/portfolio";

const types = Object.keys(TYPE_META);
const years = records.map((item) => Number(item.date.slice(0, 4)));
const first = Math.min(...years);
const last = Math.max(...years);

function parseView(params) {
  if (!["lon", "lat", "zoom"].every((key) => params.has(key) && Number.isFinite(+params.get(key)))) return null;
  return {
    center: [Number(params.get("lon")), Math.max(-85, Math.min(85, Number(params.get("lat"))))],
    zoom: Math.max(0, Math.min(18, Number(params.get("zoom")))),
  };
}

export default function Work() {
  const [params, setParams] = useSearchParams();
  const [initialView] = useState(() => parseView(params));
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState("");
  const [cursor, setCursor] = useState(null);
  const query = params.get("q") || "";
  const year = Math.min(last, Math.max(first, parseInt(params.get("year"), 10) || last));
  const layer = params.get("type") ?? types.join(",");
  const active = useMemo(() => layer.split(",").filter((item) => types.includes(item)), [layer]);
  const visible = useMemo(() => records.filter((item) =>
    active.includes(item.type) && Number(item.date.slice(0, 4)) <= year &&
    [item.title, item.summary, ...item.tags, ...item.stack].join(" ").toLowerCase().includes(query.toLowerCase().trim())
  ), [active, query, year]);
  const selected = visible.find((item) => item.slug === params.get("focus"));

  function update(fields) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(fields)) {
      if (value == null) next.delete(key);
      else next.set(key, value);
    }
    setParams(next, { replace: true });
  }

  function toggle(type) {
    const layers = active.includes(type) ? active.filter((item) => item !== type) : [...active, type];
    update({ type: layers.length === types.length ? null : layers.join(","), focus: null });
  }

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = new URLSearchParams(params);
      if (year + 1 >= last) {
        next.delete("year");
        setPlaying(false);
      } else next.set("year", year + 1);
      setParams(next, { replace: true });
    }, 1250);
    return () => clearTimeout(timer);
  }, [params, playing, setParams, year]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied("Copied");
    } catch {
      setCopied("Copy the address bar URL");
    }
    setTimeout(() => setCopied(""), 2500);
  }

  function reset() {
    setPlaying(false);
    update({ type: null, year: null, q: null, focus: null });
  }

  return (
    <div className="atlas">
      <div className="map-tools">
        <div className="flex items-center justify-between">
          <h1>Atlas</h1>
          <button onClick={copyLink}><Link2 size={16} />{copied || "Copy link"}</button>
        </div>
        <label className="search">
          <Search size={18} />
          <input aria-label="Search Atlas" type="search" value={query} placeholder="Search by title, tag or tool"
            onChange={(e) => update({ q: e.target.value || null, focus: null })} />
        </label>
        <div className="layers" role="group" aria-label="Map layers">
          {types.map((type) => (
            <button key={type} aria-pressed={active.includes(type)} onClick={() => toggle(type)}>
              <i style={{ background: TYPE_META[type].color }} />
              {TYPE_META[type].plural}
            </button>
          ))}
        </div>
        <div className="timeline">
          <button aria-label={playing ? "Pause timeline" : "Play timeline"} onClick={() => {
            if (!playing && year === last) update({ year: first, focus: null });
            setPlaying(!playing);
          }}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
          <input aria-label="Show records through year" type="range" min={first} max={last} value={year}
            onChange={(e) => { setPlaying(false); update({ year: e.target.value, focus: null }); }} />
          <span>Through {year}</span>
        </div>
        <div className="flex justify-between">
          <span aria-live="polite">{visible.length} of {records.length} records</span>
          <button onClick={reset}><RotateCcw size={14} /> Reset filters</button>
        </div>
      </div>
      <div className="map-results" aria-label="Atlas records">
        {!visible.length && <p className="empty">No matches. Try another layer or search.</p>}
        {visible.map((item) => (
          <button key={item.id} aria-pressed={item === selected} onClick={() => {
            update({ focus: item === selected ? null : item.slug });
            if (window.matchMedia("(max-width: 820px)").matches) document.getElementById("map").scrollIntoView();
          }}>
            <span><i style={{ background: TYPE_META[item.type].color }} /> {item.category} <time>{item.date.slice(0, 4)}</time></span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>
      <div className="map-pane" id="map">
        <AtlasMap records={visible} selected={selected} initialView={initialView}
          onSelect={(focus) => update({ focus })} onCursor={setCursor}
          onViewChange={({center, zoom}) => update({ lon: center[0].toFixed(4), lat: center[1].toFixed(4), zoom: zoom.toFixed(2) })} />
        {cursor && <output>{formatCoords(...cursor)}</output>}
        {selected && (
          <section className="map-detail" aria-live="polite">
            <button aria-label="Close record" onClick={() => update({ focus: null })}><X size={21} /></button>
            <p>{TYPE_META[selected.type].label} · {formatDate(selected.date)}</p>
            <h2>{selected.title}</h2>
            <p>{selected.summary}</p>
            <p>{formatCoords(selected.lng, selected.lat)}</p>
            <p>{[...selected.stack, ...selected.tags].join(" · ")}</p>
            <Link className="more" to={recordPath(selected)}>
              {selected.type === "project" ? "View project" : "Read article"} <ArrowUpRight size={17} />
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
