import { Navigate, Outlet } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout() {
  const { session } = useApp();
  if (!session) return <Navigate to="/login" replace />;
  return (
    <div className="flex min-h-screen bg-[var(--pis-bg)]">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar />
        <main className="flex-1 p-5 lg:px-6"><Outlet /></main>
      </div>
    </div>
  );
}
