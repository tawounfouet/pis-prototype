import { createContext, useContext, useEffect, useState } from "react";
import { initialEvents, initialGoals, initialTimeline, mockUser, DEMO_CREDENTIALS } from "@/data/mock";

const AppContext = createContext(null);

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const usePersisted = (key, fallback) => {
  const [value, setValue] = useState(() => load(key, fallback));
  useEffect(() => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
};

export const AppProvider = ({ children }) => {
  const [session, setSession] = usePersisted("pis_session", null);
  const [events, setEvents] = usePersisted("pis_events", initialEvents);
  const [timeline] = usePersisted("pis_timeline", initialTimeline);
  const [goals] = usePersisted("pis_goals", initialGoals);
  const [context, setContext] = usePersisted("pis_context", "Personnel");

  const loginWithPassword = (email, password) => {
    if (email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      setSession({ ...mockUser, provider: "password" });
      return true;
    }
    return false;
  };
  const loginWithGoogle = () => setSession({ ...mockUser, provider: "google" });
  const logout = () => setSession(null);
  const addEvent = (evt) =>
    setEvents((prev) => [...prev, { ...evt, id: `e${Date.now()}` }].sort((a, b) => a.date.localeCompare(b.date)));

  return (
    <AppContext.Provider
      value={{ session, loginWithPassword, loginWithGoogle, logout, events, addEvent, timeline, goals, context, setContext }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
