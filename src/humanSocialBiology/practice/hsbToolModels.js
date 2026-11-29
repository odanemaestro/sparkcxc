export const SIMPLE_GENOTYPES = ["AA", "Aa", "aa"];
export const ABO_GENOTYPES = ["AA", "AO", "BB", "BO", "AB", "OO"];
const alleleOrder = { A: 0, B: 1, O: 2, a: 3 };

export function geneticCross(parent1, parent2, model = "simple") {
  if (!["simple", "abo"].includes(model)) return null;
  const allowed = model === "abo" ? ABO_GENOTYPES : SIMPLE_GENOTYPES;
  if (!allowed.includes(parent1) || !allowed.includes(parent2)) return null;
  const gametes1 = parent1.split("");
  const gametes2 = parent2.split("");
  const cells = gametes1.map(first => gametes2.map(second => [first, second].sort((a, b) => alleleOrder[a] - alleleOrder[b]).join("")));
  const counts = {};
  for (const genotype of cells.flat()) counts[genotype] = (counts[genotype] || 0) + 1;
  const phenotype = genotype => model === "abo"
    ? genotype === "AB" ? "Group AB" : genotype.includes("A") ? "Group A" : genotype.includes("B") ? "Group B" : "Group O"
    : genotype === "aa" ? "Recessive characteristic" : "Dominant characteristic";
  const phenotypeCounts = {};
  for (const genotype of cells.flat()) {
    const name = phenotype(genotype);
    phenotypeCounts[name] = (phenotypeCounts[name] || 0) + 1;
  }
  return { gametes1, gametes2, cells, counts, phenotypeCounts };
}

export function measurementSummary(raw) {
  const input = String(raw ?? "").trim();
  if (!input) return { error: "Enter measurements separated by commas, spaces or new lines." };
  const parts = input.split(/[\s,;]+/);
  if (parts.length > 100) return { error: "Use up to 100 measurements in one calculation." };
  if (parts.some(part => !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(part))) {
    return { error: "Use numbers only. Put the measurement unit in the unit field." };
  }
  const values = parts.map(Number);
  if (values.some(value => !Number.isFinite(value) || Math.abs(value) > 1e12)) return { error: "Use finite measurements between −1 trillion and 1 trillion." };
  const sorted = [...values].sort((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return {
    count: values.length,
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: values.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2,
    min: sorted[0], max: sorted.at(-1), range: sorted.at(-1) - sorted[0],
  };
}

export function percentageChange(start, end) {
  if (!String(start ?? "").trim() || !String(end ?? "").trim()) return null;
  const first = Number(start), last = Number(end);
  if (!Number.isFinite(first) || !Number.isFinite(last) || first <= 0 || last < 0) return null;
  const result = (last - first) / first * 100;
  return Number.isFinite(result) ? result : null;
}
