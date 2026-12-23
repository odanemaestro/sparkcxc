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

  // Some questions refer to separate figures with question text between them.
  const images = [figures.get(entry.precededBy), entry].filter(Boolean);
  return (
    <figure className="fnh-historical-source-figure">
      {images.map(image => <img key={image.id}
        src={`./fnh/past-paper-figures/fnh-p${image.paper}-${image.year}-${image.id}.png`}
        alt={image.alt} loading="lazy" decoding="async" />)}
      <figcaption>Source scan · {entry.year} Paper {String(entry.paper).padStart(2, "0")} · PDF page {entry.page}</figcaption>
    </figure>
  );
}
