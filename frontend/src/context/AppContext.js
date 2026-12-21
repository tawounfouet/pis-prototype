import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearFiles } from "@/lib/files";
import { initialActivities, initialCareer, initialDocuments, initialEducation, initialEvents, initialLife, initialRefs, initialRelations, initialFinances, initialGoals, initialHealth, initialTimeline, mockUser, DEMO_CREDENTIALS } from "@/data/mock";

const AppContext = createContext(null);

const DATA_KEYS = ["pis_events", "pis_events_v2", "pis_health", "pis_goals", "pis_goals_v2", "pis_documents", "pis_finances", "pis_life", "pis_career", "pis_refs", "pis_relations", "pis_education", "pis_activities", "pis_context", "pis_profile", "pis_timeline"];

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const usePersisted = (key, fallback) => {
  const [value, setValue] = useState(() => load(key, null) ?? (typeof fallback === "function" ? fallback() : fallback));
  useEffect(() => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
};

const useCollection = (key, fallback, prefix) => {
  const [items, setItems] = usePersisted(key, fallback);
  const api = useMemo(
    () => ({
      add: (item) => setItems((p) => [...p, { ...item, id: `${prefix}${Date.now()}` }]),
      update: (id, patch) => setItems((p) => p.map((i) => (i.id === id ? { ...i, ...patch } : i))),
      remove: (id) => setItems((p) => p.filter((i) => i.id !== id)),
    }),
    [setItems, prefix]
  );
  return [items, api];
};

const byDate = (a, b) => a.date.localeCompare(b.date);

// Keeps records created before contexts existed
const seed = (initial, legacyKey) => () => [
  ...initial,
  ...load(legacyKey, [])
    .filter((e) => !initial.some((i) => i.id === e.id))
    .map((e) => ({ ...e, context: "Personnel" })),
];

export const AppProvider = ({ children }) => {
  const [auth, setAuth] = usePersisted("pis_session", null);
  const [profile, setProfile] = usePersisted("pis_profile", mockUser);
  const [events, eventsApi] = useCollection("pis_events_v2", seed(initialEvents, "pis_events"), "e");
  const [health, healthApi] = useCollection("pis_health", initialHealth, "h");
  const [goals, goalsApi] = useCollection("pis_goals_v2", seed(initialGoals, "pis_goals"), "g");
  const [documents, documentsApi] = useCollection("pis_documents", initialDocuments, "d");
  const [finances, financesApi] = useCollection("pis_finances", initialFinances, "f");
  const [life, lifeApi] = useCollection("pis_life", initialLife, "l");
  const [career, careerApi] = useCollection("pis_career", initialCareer, "c");
  const [relations, relationsApi] = useCollection("pis_relations", initialRelations, "r");
  const [education, educationApi] = useCollection("pis_education", initialEducation, "s");
  const [activities, activitiesApi] = useCollection("pis_activities", initialActivities, "a");
  const [refs, setRefs] = usePersisted("pis_refs", initialRefs);
  const [context, setContext] = usePersisted("pis_context", "Personnel");
  const [editingId, setEditingId] = useState(null);

  const loginWithPassword = (email, password) => {
    if (email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      setAuth({ provider: "password" });
      return true;
    }
    return false;
  };
  const loginWithGoogle = () => setAuth({ provider: "google" });
  const logout = () => setAuth(null);
  const updateProfile = (patch) => setProfile((p) => ({ ...p, ...patch }));
  const resetData = () => {
    DATA_KEYS.forEach((k) => localStorage.removeItem(k));
    clearFiles().catch(() => {}).finally(() => window.location.assign("/"));
  };

  const importData = (entries) => {
    entries.forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)));
    clearFiles().catch(() => {}).finally(() => window.location.assign("/"));
  };

  const value = {
    session: auth ? { ...mockUser, ...profile, provider: auth.provider } : null,
    loginWithPassword, loginWithGoogle, logout, updateProfile, resetData, importData,
    context, setContext,
    events,
    contextEvents: events.filter((e) => e.context === context).sort(byDate),
    addEvent: eventsApi.add, updateEvent: eventsApi.update, deleteEvent: eventsApi.remove,
    editingId, setEditingId,
    timeline: initialTimeline,
    contextTimeline: initialTimeline.filter((t) => t.context === context),
    goals,
    contextGoals: goals.filter((g) => g.context === context),
    documents,
    addDocument: documentsApi.add, updateDocument: documentsApi.update, deleteDocument: documentsApi.remove,
    finances: [...finances].sort(byDate),
    addFinance: financesApi.add, updateFinance: financesApi.update, deleteFinance: financesApi.remove,
    addGoal: goalsApi.add, updateGoal: goalsApi.update, deleteGoal: goalsApi.remove,
    life, addLife: lifeApi.add, updateLife: lifeApi.update, deleteLife: lifeApi.remove,
    career, addCareer: careerApi.add, updateCareer: careerApi.update, deleteCareer: careerApi.remove,
    relations, addRelation: relationsApi.add, updateRelation: relationsApi.update, deleteRelation: relationsApi.remove,
    education, addEducation: educationApi.add, updateEducation: educationApi.update, deleteEducation: educationApi.remove,
    activities, addActivity: activitiesApi.add, updateActivity: activitiesApi.update, deleteActivity: activitiesApi.remove,
    refs: { ...initialRefs, ...refs },
    updateRefs: (patch) => setRefs((r) => ({ ...r, ...patch })),
    health: [...health].sort(byDate),
    addHealth: healthApi.add, updateHealth: healthApi.update, deleteHealth: healthApi.remove,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
