const str = (v) => typeof v === "string";
const num = (v) => typeof v === "number" && Number.isFinite(v);
const strings = (a) => Array.isArray(a) && a.length > 0 && a.every((s) => str(s) && s);

const LISTS = {
  evenements: { key: "pis_events_v2", ok: (r) => r.date && str(r.context) },
  objectifs: { key: "pis_goals_v2", ok: (r) => num(r.progress) && str(r.context) },
  sante: { key: "pis_health", ok: (r) => r.date && str(r.type) },
  documents: { key: "pis_documents", ok: (r) => str(r.date) && str(r.category), map: (r) => ({ ...r, file: null }) },
  finances: { key: "pis_finances", ok: (r) => r.date && num(r.amount) && str(r.type) },
  parcours: { key: "pis_career", ok: (r) => r.date && str(r.type) },
  evenementsDeVie: { key: "pis_life", ok: (r) => r.date && str(r.category) },
  relations: { key: "pis_relations", ok: (r) => str(r.date) && str(r.group) },
  activites: { key: "pis_activities", ok: (r) => r.date && num(r.distance) && str(r.sport) },
  formation: { key: "pis_education", ok: (r) => str(r.date) && str(r.type) && str(r.status) },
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
    if (!p || !str(p.firstName) || !p.firstName || !str(p.lastName) || !p.lastName || !strings(p.contexts)) throw invalid("profil");
    entries.push(["pis_profile", p], ["pis_context", p.contexts[0]]);
  }
  if ("referentiels" in data) {
    const r = data.referentiels;
    if (!r || typeof r !== "object" || !Object.values(r).every(strings)) throw invalid("referentiels");
    entries.push(["pis_refs", r]);
  }
  if (!entries.length) throw new Error("Ce fichier ne contient aucune donnée PIS.");
  return { entries, count };
};
