export const parseISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const shortFr = (s) => {
  const d = parseISO(s);
  return `${d.getDate()} ${d.toLocaleDateString("fr-FR", { month: "short" })}`;
};

export const longFr = (d) => {
  const str = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const nextBirthday = (iso, from) => {
  const birth = parseISO(iso);
  let next = new Date(from.getFullYear(), birth.getMonth(), birth.getDate());
  if (next < from) next = new Date(from.getFullYear() + 1, birth.getMonth(), birth.getDate());
  return { date: toISO(next), days: Math.round((next - from) / 86400000), age: next.getFullYear() - birth.getFullYear() };
};
