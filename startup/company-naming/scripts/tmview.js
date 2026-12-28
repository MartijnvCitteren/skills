// Run on https://www.tmdn.org/tmview/ in a browser; requests from outside that page are blocked.
// Set names (including variants) and classes first.
const names = ["examplename"];
const classes = ["9", "35", "42"];
const offices = ["EM", "BX", "WO"]; // EM = EUIPO, BX = BOIP, WO = WIPO
const territory = ["EM", "BX", "NL", "BE", "LU"]; // where protection matters
const max = 60;
const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const distance = (a, b) => {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
};
const prefix = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };
const search = async (name, criteria, cls) => {
  const hits = [];
  for (let page = 1; page <= 5; page++) {
    const body = { page: String(page), pageSize: "100", criteria, basicSearch: name,
      fTMStatus: ["Filed", "Registered"], fOffices: offices };
    if (cls) body.fNiceClass = cls;
    const r = await fetch("/tmview/api/search/results?translate=true", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`TMview ${r.status} for ${name}`);
    const d = await r.json();
    hits.push(...(d.tradeMarks || []));
    if (page >= d.totalPages) return { hits, complete: true };
  }
  return { hits, complete: false };
};
const out = {};
for (const name of names) {
  try {
    const n = norm(name), seen = new Map();
    // F = fuzzy, C = contains. The last search covers all classes, to catch well-known marks.
    const sets = [await search(name, "F", classes), await search(name, "C", classes), await search(name, "F", null)];
    for (const m of sets.flatMap(s => s.hits)) {
      const t = norm(m.tmName), words = (m.tmName || "").split(/\s+/).map(norm).filter(Boolean);
      const whole = distance(n, t), word = Math.min(...words.map(w => distance(n, w)));
      // Compare per word too, so that "Talmar Group" is found for "Talmark".
      if (whole > 2 && word > 1 && !words.some(w => w.startsWith(n))) continue;
      if (!(m.tProtection || []).some(p => territory.includes(p))) continue;
      seen.set(m.ST13, { mark: m.tmName, distance: Math.min(whole, word),
        prefix: Math.max(prefix(n, t), ...words.map(w => prefix(n, w))), office: m.tmOffice,
        classes: (m.niceClass || []).join(","),
        overlap: (m.niceClass || []).filter(k => classes.includes(String(k))).length,
        owner: (m.applicantName || []).join("; "), status: m.tradeMarkStatus,
        year: (m.applicationDate || "").slice(0, 4) });
    }
    const all = [...seen.values()].sort((a, b) =>
      (b.overlap > 0) - (a.overlap > 0) || a.distance - b.distance || b.prefix - a.prefix || b.overlap - a.overlap);
    out[name] = { complete: sets.every(s => s.complete), total: all.length,
      shown: Math.min(max, all.length), matches: all.slice(0, max) };
  } catch (e) { out[name] = { error: String(e) }; }
}
out; // inside a function or evaluate: return out
