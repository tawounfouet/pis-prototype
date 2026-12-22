import "@/App.css";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import ClerkAuthProvider from "@/components/auth/ClerkAuthProvider";
import { Toaster } from "@/components/ui/sonner";
import { AppProvider } from "@/context/AppContext";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import Placeholder from "@/pages/Placeholder";
import Sante from "@/pages/Sante";
import Documents from "@/pages/Documents";
import Finances from "@/pages/Finances";
import Relations from "@/pages/Relations";
import Activites from "@/pages/Activites";
import Formation from "@/pages/Formation";
import Evenements from "@/pages/Evenements";
import Carriere from "@/pages/Carriere";
import Referentiels from "@/pages/Referentiels";
import Confidentialite from "@/pages/Confidentialite";
import Identite from "@/pages/Identite";
import Parametres from "@/pages/Parametres";

function App() {
  return (
    <BrowserRouter>
      <ClerkAuthProvider>
      <AppProvider>
        <Routes>
          <Route path="/sign-in/*" element={<Login mode="sign-in" />} />
          <Route path="/sign-up/*" element={<Login mode="sign-up" />} />
          <Route path="/login" element={<Navigate to="/sign-in" replace />} />
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="sante" element={<Sante />} />
            <Route path="documents" element={<Documents />} />
            <Route path="finances" element={<Finances />} />
            <Route path="relations" element={<Relations />} />
            <Route path="activites" element={<Activites />} />
            <Route path="formation" element={<Formation />} />
            <Route path="evenements" element={<Evenements />} />
            <Route path="carriere" element={<Carriere />} />
            <Route path="referentiels" element={<Referentiels />} />
            <Route path="confidentialite" element={<Confidentialite />} />
            <Route path="identite" element={<Identite />} />
            <Route path="parametres" element={<Parametres />} />
            <Route path="*" element={<Placeholder />} />
          </Route>
        </Routes>
      </AppProvider>
      </ClerkAuthProvider>
      <Toaster position="top-right" />
    </BrowserRouter>
  );
}

export default App;
