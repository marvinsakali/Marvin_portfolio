import { useEffect, useRef, useState } from "react";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import { TYPE_META } from "../lib/atlas";

function features(records) {
  return {
    type: "FeatureCollection",
    features: records.map(({ lng, lat, type, slug }) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [lng, lat] },
      properties: { type, slug },
    })),
  };
}

function palette() {
  const root = document.documentElement;
  const dark = root.dataset.theme === "dark";
  const style = getComputedStyle(root);
  return {
    sea: dark ? "#151a20" : "#edf3f8",
    land: dark ? "#3b4651" : "#cdd7df",
    line: dark ? "#687888" : "#93a5b3",
    points: ["match", ["get", "type"],
      ...Object.keys(TYPE_META).flatMap((key) => [key, style.getPropertyValue("--color-" + key).trim()]),
      "#0964a6"],
  };
}

// Natural Earth, via world-atlas 2.0.2. Local outlines keep the map independent of a tile service.
function baseStyle() {
  const colors = palette();
  return {
    version: 8,
    sources: {
      countries: { type: "geojson", data: import.meta.env.BASE_URL + "countries.geojson", attribution: "Natural Earth" },
    },
    layers: [
      { id: "water", type: "background", paint: { "background-color": colors.sea } },
      { id: "land", type: "fill", source: "countries", paint: { "fill-color": colors.land, "fill-outline-color": colors.line } },
    ],
  };
}

export default function AtlasMap({ records, selected, initialView, onSelect, onCursor, onViewChange }) {
  const container = useRef(null);
  const initial = useRef(initialView);
  const restoredSelection = useRef(initialView && selected);
  const handlers = useRef({});
  const [map, setMap] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    handlers.current = { onSelect, onCursor, onViewChange, selected };
  }, [onSelect, onCursor, onViewChange, selected]);

  useEffect(() => {
    let cancelled = false;
    let instance;
    let observer;
    async function start() {
      const [lib] = await Promise.all([import("maplibre-gl"), import("maplibre-gl/dist/maplibre-gl.css")]);
      if (cancelled) return;
      lib.setWorkerUrl(workerUrl);
      const width = container.current.clientWidth;
      instance = new lib.Map({
        container: container.current,
        style: baseStyle(),
        center: initial.current?.center ?? [12, 19],
        zoom: initial.current?.zoom ?? Math.max(0, Math.log2(width / 510)),
        attributionControl: { compact: true },
      });
      instance.addControl(new lib.NavigationControl({ showCompass: false }));
      instance.on("load", () => {
        const colors = palette();
        instance.addSource("records", { type: "geojson", data: features([]) });
        instance.addLayer({
          id: "halo", source: "records", type: "circle",
          paint: { "circle-radius": 14, "circle-color": colors.points, "circle-opacity": 0.2 },
        });
        instance.addLayer({
          id: "points", source: "records", type: "circle",
          paint: { "circle-radius": 6, "circle-color": colors.points, "circle-stroke-width": 1.5, "circle-stroke-color": colors.sea },
        });
        instance.on("click", "halo", (event) => {
          // Several projects can share a location. Repeat clicks cycle through them.
          const hits = event.features.map((feature) => feature.properties.slug);
          const current = hits.indexOf(handlers.current.selected?.slug);
          handlers.current.onSelect(hits[(current + 1) % hits.length]);
        });
        instance.on("mouseenter", "halo", () => { instance.getCanvas().style.cursor = "pointer"; });
        instance.on("mouseleave", "halo", () => { instance.getCanvas().style.cursor = ""; });
        instance.on("mousemove", (event) => handlers.current.onCursor(event.lngLat.wrap().toArray()));
        instance.on("mouseout", () => handlers.current.onCursor(null));
        instance.on("moveend", () => handlers.current.onViewChange({
          center: instance.getCenter().wrap().toArray(), zoom: instance.getZoom(),
        }));
        observer = new MutationObserver(() => {
          const next = palette();
          instance.setPaintProperty("water", "background-color", next.sea);
          instance.setPaintProperty("land", "fill-color", next.land);
          instance.setPaintProperty("land", "fill-outline-color", next.line);
          instance.setPaintProperty("points", "circle-stroke-color", next.sea);
          for (const id of ["halo", "points"]) instance.setPaintProperty(id, "circle-color", next.points);
        });
        observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
        setMap(instance);
      });
    }
    start().catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      observer?.disconnect();
      instance?.remove();
    };
  }, []);

  useEffect(() => { map?.getSource("records")?.setData(features(records)); }, [map, records]);

  useEffect(() => {
    if (!map) return;
    const restored = restoredSelection.current;
    restoredSelection.current = null;
    if (!selected || restored === selected) return;
    map.easeTo({
      center: [selected.lng, selected.lat],
      zoom: Math.max(map.getZoom(), 4),
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 750,
    });
  }, [map, selected]);

  return (
    <>
      <div ref={container} className="size-full" />
      {!map && <p className="absolute inset-x-6 top-12 text-center" role="status">
        {failed ? "Map unavailable. Select a record from the list to explore it." : "Loading map…"}
      </p>}
    </>
  );
}
