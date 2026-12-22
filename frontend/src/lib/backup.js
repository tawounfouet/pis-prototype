const str = (v) => typeof v === "string";
const num = (v) => typeof v === "number" && Number.isFinite(v);
const strings = (a) => Array.isArray(a) && a.length > 0 && a.every((s) => str(s) && s);

const LISTS = {
  evenements: { key: "events", ok: (r) => r.date && str(r.context) },
  objectifs: { key: "goals", ok: (r) => num(r.progress) && str(r.context) },
  sante: { key: "health", ok: (r) => r.date && str(r.type) },
  documents: { key: "documents", ok: (r) => str(r.date) && str(r.category), map: (r) => ({ ...r, file: null }) },
  finances: { key: "finances", ok: (r) => r.date && num(r.amount) && str(r.type) },
  parcours: { key: "career", ok: (r) => r.date && str(r.type) },
  evenementsDeVie: { key: "life", ok: (r) => r.date && str(r.category) },
  relations: { key: "relations", ok: (r) => str(r.date) && str(r.group) },
  activites: { key: "activities", ok: (r) => r.date && num(r.distance) && str(r.sport) },
  formation: { key: "education", ok: (r) => str(r.date) && str(r.type) && str(r.status) },
};

const invalid = (section) => new Error(`La section « ${section} » de la sauvegarde est invalide.`);

export const parseBackup = (text) => {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Ce fichier n'est pas une sauvegarde PIS lisible.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Ce fichier n'est pas une sauvegarde PIS lisible.");

  const entries = [];
  let count = 0;
  Object.entries(LISTS).forEach(([section, { key, ok, map }]) => {
    if (!(section in data)) return;
    const items = data[section];
    const valid = Array.isArray(items) && items.every((r) => r && typeof r === "object" && str(r.id) && str(r.title) && r.title && (!("date" in r) || str(r.date)) && ok(r));
    if (!valid) throw invalid(section);
    entries.push([key, map ? items.map(map) : items]);
    count += items.length;
  });
  if ("profil" in data) {
    const p = data.profil;
    if (!p || !str(p.firstName) || !p.firstName || !str(p.lastName) || !strings(p.contexts)) throw invalid("profil");
    entries.push(["profile", p], ["context", p.contexts[0]]);
  }
  if ("referentiels" in data) {
    const r = data.referentiels;
    if (!r || typeof r !== "object" || !Object.values(r).every(strings)) throw invalid("referentiels");
    entries.push(["refs", r]);
  }
  if (!entries.length) throw new Error("Ce fichier ne contient aucune donnée PIS.");
  return { entries, count };
};
