import React from "react";
import figureManifest from "../data/fnhHistoricalSourceFigureManifest.json";
import "./fnhHistoricalSourceFigure.css";

const figures = new Map(figureManifest.map((entry) => [entry.id, entry]));

export function hasFnhHistoricalSourceFigure(id) {
  return figures.has(id);
}

export default function FnhHistoricalSourceFigure({ id }) {
  const entry = figures.get(id);
  if (!entry) return null;

  const src = `./fnh/past-paper-figures/fnh-p${entry.paper}-${entry.year}-${entry.id}.png`;
  return (
    <figure className="fnh-historical-source-figure">
      <img src={src} alt={entry.alt} loading="lazy" decoding="async" />
      <figcaption>Source scan · {entry.year} Paper {String(entry.paper).padStart(2, "0")} · PDF page {entry.page}</figcaption>
    </figure>
  );
}
