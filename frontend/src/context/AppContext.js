import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useAuth, useUser } from "@clerk/react";
import { toast } from "sonner";
import { deleteFile } from "@/lib/files";
import { toISO } from "@/lib/dates";
import {
  TODAY, initialActivities, initialCareer, initialDocuments, initialEducation, initialEvents, initialFinances,
  initialGoals, initialHealth, initialLife, initialRefs, initialRelations, initialTimeline, mockUser,
} from "@/data/mock";

const AppContext = createContext(null);
const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api/me/data`;
const DEFAULT_CONTEXTS = ["Personnel", "Professionnel", "Famille"];
const LISTS = ["timeline", "events", "goals", "health", "documents", "finances", "life", "career", "relations", "education", "activities"];

// Data kept by the earlier sign-in-less version of the app, claimed by the first account on this browser
const LEGACY_KEYS = {
  profile: "pis_profile", context: "pis_context", refs: "pis_refs", events: "pis_events_v2", goals: "pis_goals_v2",
  health: "pis_health", documents: "pis_documents", finances: "pis_finances", life: "pis_life", career: "pis_career",
  relations: "pis_relations", education: "pis_education", activities: "pis_activities",
};
const LEGACY_EXTRA = ["pis_events", "pis_goals", "pis_timeline", "pis_session"];

const read = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};
const cacheKey = (userId) => `pis:${userId}`;

const sampleData = () => ({
  profile: mockUser, context: "Personnel", refs: initialRefs, timeline: initialTimeline, events: initialEvents,
  goals: initialGoals, health: initialHealth, documents: initialDocuments, finances: initialFinances, life: initialLife,
  career: initialCareer, relations: initialRelations, education: initialEducation, activities: initialActivities,
});

const emptyData = (user) => {
  const email = user?.primaryEmailAddress?.emailAddress || "";
  return {
    profile: {
      firstName: user?.firstName || email.split("@")[0] || "Moi", lastName: user?.lastName || "", email,
      country: "", timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Paris", contexts: DEFAULT_CONTEXTS,
      birthDate: "", birthPlace: "", nationality: "", maritalStatus: "", phone: "", address: "", postalCode: "", city: "",
      showDaily: true, weeklyKmTarget: 0,
    },
    context: DEFAULT_CONTEXTS[0], refs: initialRefs, ...Object.fromEntries(LISTS.map((l) => [l, []])),
  };
};

const normalize = (data, user) => {
  const base = emptyData(user);
  return { ...base, ...data, profile: { ...base.profile, ...data.profile }, refs: { ...initialRefs, ...data.refs } };
};

const readLegacy = () => {
  const found = Object.fromEntries(Object.entries(LEGACY_KEYS).map(([f, k]) => [f, read(k)]).filter(([, v]) => v !== null));
  ["events", "goals", "timeline"].forEach((f) => {
    const old = Array.isArray(found[f]) ? null : read(`pis_${f}`);
    if (Array.isArray(old)) found[f] = old.map((x) => ({ context: "Personnel", ...x }));
  });
  if (!Object.keys(found).length) return null;
  return { ...sampleData(), ...found, profile: { ...mockUser, ...found.profile } };
};
const clearLegacy = () => [...Object.values(LEGACY_KEYS), ...LEGACY_EXTRA].forEach((k) => localStorage.removeItem(k));

const byDate = (a, b) => a.date.localeCompare(b.date);

export const AppProvider = ({ children }) => {
  const { isLoaded, isSignedIn, userId, getToken, signOut } = useAuth();
  const { user } = useUser();
  const [status, setStatus] = useState("idle");
  const [data, setDataState] = useState(null);
  const [sync, setSync] = useState("saved");
  const [editingId, setEditingId] = useState(null);
  const live = useRef({});
  live.current = { user, userId };
  const ref = useRef({ version: 0, dirty: false, saving: false, legacy: false, data: null, timer: null });

  const request = useCallback(async (method, body) => fetch(API_URL, {
    method,
    headers: { Authorization: `Bearer ${await getToken()}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  }), [getToken]);

  const load = useCallback(async () => {
    const r = ref.current;
    clearTimeout(r.timer);
    setStatus("loading");
    const cached = read(cacheKey(userId));
    let next;
    try {
      const res = await request("GET");
      if (!res.ok) throw new Error(String(res.status));
      const body = await res.json();
      if (live.current.userId !== userId) return;
      r.version = body.version;
      r.dirty = false;
      if (body.data && cached?.dirty && cached.version === body.version) {
        next = cached.data;
        r.dirty = true;
      } else if (body.data) {
        next = body.data;
      } else {
        const legacy = cached ? null : readLegacy();
        if (legacy || cached?.legacy) r.legacy = true;
        next = cached?.data || legacy || emptyData(live.current.user);
        r.dirty = true;
      }
      setSync(r.dirty ? "saving" : "saved");
    } catch {
      if (live.current.userId !== userId) return;
      if (!cached) return setStatus("error");
      next = cached.data;
      r.version = cached.version;
      r.dirty = true;
      setSync("offline");
    }
    setDataState(normalize(next, live.current.user));
    setStatus("ready");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, request]);

  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn && user) load();
    else { setStatus("idle"); setDataState(null); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn, userId, !!user]);

  const push = useCallback(async () => {
    const r = ref.current;
    if (r.saving || !r.dirty || !r.data) return;
    r.saving = true;
    setSync("saving");
    const sent = r.data;
    const retry = (ms) => { clearTimeout(r.timer); r.timer = setTimeout(push, ms); };
    try {
      const res = await request("PUT", { data: sent, base_version: r.version });
      if (res.status === 409) {
        r.saving = false;
        toast.info("Vos informations ont été modifiées depuis un autre appareil : la version la plus récente a été rechargée.");
        localStorage.removeItem(cacheKey(userId));
        return load();
      }
      if (res.status >= 400 && res.status < 500) {
        setSync("error");
        toast.error("L'enregistrement en ligne a été refusé. Vos modifications restent dans ce navigateur.");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      r.version = (await res.json()).version;
      if (r.legacy) { clearLegacy(); r.legacy = false; }
      if (r.data === sent) {
        r.dirty = false;
        write(cacheKey(userId), { data: sent, version: r.version, dirty: false });
        setSync("saved");
      } else retry(300);
    } catch {
      setSync("offline");
      retry(10000);
    } finally {
      r.saving = false;
    }
  }, [request, load, userId]);

  useEffect(() => {
    const r = ref.current;
    r.data = data;
    if (status !== "ready" || !data || !userId) return;
    write(cacheKey(userId), { data, version: r.version, dirty: r.dirty, legacy: r.legacy });
    if (!r.dirty) return;
    clearTimeout(r.timer);
    r.timer = setTimeout(push, 800);
  }, [data, status, userId, push]);

  const setData = useCallback((updater) => {
    ref.current.dirty = true;
    setSync("saving");
    setDataState((d) => (typeof updater === "function" ? updater(d) : updater));
  }, []);

  const logout = async () => {
    clearTimeout(ref.current.timer);
    await push();
    signOut();
  };

  if (!isSignedIn || !data || status !== "ready") {
    const value = { authLoaded: isLoaded, signedIn: !!isSignedIn, status, session: null, retry: load, logout: () => signOut() };
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
  }

  const col = (name, prefix) => ({
    add: (item) => setData((d) => ({ ...d, [name]: [...d[name], { ...item, id: `${prefix}${Date.now()}` }] })),
    update: (id, patch) => setData((d) => ({ ...d, [name]: d[name].map((i) => (i.id === id ? { ...i, ...patch } : i)) })),
    remove: (id) => setData((d) => ({ ...d, [name]: d[name].filter((i) => i.id !== id) })),
  });
  const dropFiles = () => data.documents.forEach((d) => d.file && deleteFile(d.file.id).catch(() => {}));
  const { profile, context } = data;
  const todayISO = toISO(TODAY);
  const [events, goals, health, documents, finances, life, career, relations, education, activities] = [
    col("events", "e"), col("goals", "g"), col("health", "h"), col("documents", "d"), col("finances", "f"),
    col("life", "l"), col("career", "c"), col("relations", "r"), col("education", "s"), col("activities", "a"),
  ];

  const value = {
    authLoaded: true, signedIn: true, status, sync, retry: load,
    session: { ...profile, initials: `${profile.firstName?.[0] || ""}${profile.lastName?.[0] || ""}`.toUpperCase() || "?" },
    accountEmail: user?.primaryEmailAddress?.emailAddress || "",
    logout,
    updateProfile: (patch) => setData((d) => ({ ...d, profile: { ...d.profile, ...patch } })),
    resetData: (mode) => { dropFiles(); setData(mode === "sample" ? sampleData() : emptyData(user)); },
    importData: (entries) => { dropFiles(); setData((d) => normalize({ profile: d.profile, context: d.context, refs: d.refs, ...Object.fromEntries(entries) }, user)); },
    context, setContext: (c) => setData((d) => ({ ...d, context: c })),
    events: data.events,
    contextEvents: data.events.filter((e) => e.context === context).sort(byDate),
    addEvent: events.add, updateEvent: events.update, deleteEvent: events.remove,
    editingId, setEditingId,
    timeline: data.timeline,
    contextTimeline: [...data.timeline, ...data.events.filter((e) => e.date < todayISO)]
      .filter((t) => t.context === context).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4),
    goals: data.goals,
    contextGoals: data.goals.filter((g) => g.context === context),
    addGoal: goals.add, updateGoal: goals.update, deleteGoal: goals.remove,
    documents: data.documents,
    addDocument: documents.add, updateDocument: documents.update, deleteDocument: documents.remove,
    finances: [...data.finances].sort(byDate),
    addFinance: finances.add, updateFinance: finances.update, deleteFinance: finances.remove,
    life: data.life, addLife: life.add, updateLife: life.update, deleteLife: life.remove,
    career: data.career, addCareer: career.add, updateCareer: career.update, deleteCareer: career.remove,
    relations: data.relations, addRelation: relations.add, updateRelation: relations.update, deleteRelation: relations.remove,
    education: data.education, addEducation: education.add, updateEducation: education.update, deleteEducation: education.remove,
    activities: data.activities, addActivity: activities.add, updateActivity: activities.update, deleteActivity: activities.remove,
    refs: data.refs,
    updateRefs: (patch) => setData((d) => ({ ...d, refs: { ...d.refs, ...patch } })),
    health: [...data.health].sort(byDate),
    addHealth: health.add, updateHealth: health.update, deleteHealth: health.remove,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
