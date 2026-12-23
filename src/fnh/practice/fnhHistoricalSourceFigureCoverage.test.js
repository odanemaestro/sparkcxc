import fs from "fs";
import path from "path";
import manifest from "../data/fnhHistoricalSourceFigureManifest.json";
import FnhHistoricalSourceFigure from "./FnhHistoricalSourceFigure";
import FnhPaper1HistoricalDiagram from "./FnhPaper1HistoricalDiagram";
import FnhHistoricalDiagram from "./FnhHistoricalDiagram";

const publicFigures = path.resolve(__dirname, "../../../public/fnh/past-paper-figures");

describe("historical FNH source figure crops", () => {
  test("every manifest crop has a source page, bounded crop rectangle and PNG asset", () => {
    const seen = new Set();
    for (const entry of manifest) {
      expect(seen.has(entry.id)).toBe(false);
      seen.add(entry.id);
      expect([1, 2]).toContain(entry.paper);
      expect(entry.page).toBeGreaterThan(0);
      expect(entry.rect).toHaveLength(4);
      expect(entry.rect.every((value) => Number.isFinite(value) && value >= 0 && value <= 1)).toBe(true);
      expect(entry.rect[0] + entry.rect[2]).toBeLessThanOrEqual(1);
      expect(entry.rect[1] + entry.rect[3]).toBeLessThanOrEqual(1);
      expect(entry.alt).toBeTruthy();
      const filename = `fnh-p${entry.paper}-${entry.year}-${entry.id}.png`;
      const asset = path.join(publicFigures, filename);
      expect(fs.existsSync(asset)).toBe(true);
      expect(fs.readFileSync(asset).subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    }
  });

  test("both historical paper renderers use the source crop for every mapped figure", () => {
    for (const entry of manifest) {
      const renderer = entry.paper === 1 ? FnhPaper1HistoricalDiagram : FnhHistoricalDiagram;
      const figure = renderer({ type: entry.id });
      expect(figure.type).toBe(FnhHistoricalSourceFigure);
      expect(figure.props.id).toBe(entry.id);
    }
  });
});
