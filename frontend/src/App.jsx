import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Bell, Camera, Command, LayoutDashboard, MessageSquare, Settings, ShieldCheck, Users } from "lucide-react";
import Sidebar from "./components/common/Sidebar";
import OverviewPage from "./pages/OverviewPage";
import AlertsPage from "./pages/AlertsPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import NearestCCTVs from "./pages/NearestCCTVs";
import NotifyPage from "./pages/NotifyPage";
import ChatBotPage from "./pages/ChatBotPage";

export const NAV_ITEMS = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Live alerts", path: "/alerts", icon: Bell },
  { label: "Case intelligence", path: "/case-statistics", icon: Users },
  { label: "Notify centre", path: "/notify", icon: MessageSquare },
  { label: "Camera network", path: "/nearest-cctvs", icon: Camera },
  { label: "AI assistant", path: "/chatbot", icon: Command },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function PageShell({ children, eyebrow, title, description, action }) {
  return <section className="page-shell">
    <div className="page-heading">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>
      {action && <div className="heading-action">{action}</div>}
    </div>
    {children}
  </section>;
}

export default function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  return <div className="app-frame">
    <Sidebar open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    <div className="workspace">
      <header className="mobile-topbar">
        <button className="icon-button" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><ShieldCheck size={20}/></button>
        <span>ZEN<span className="brand-accent">SAFE</span></span><span className="status-dot"/>
      </header>
      <Routes>
        <Route path="/" element={<OverviewPage/>}/>
        <Route path="/alerts" element={<AlertsPage/>}/>
        <Route path="/case-statistics" element={<UsersPage/>}/>
        <Route path="/notify" element={<NotifyPage/>}/>
        <Route path="/settings" element={<SettingsPage/>}/>
        <Route path="/nearest-cctvs" element={<NearestCCTVs/>}/>
        <Route path="/chatbot" element={<ChatBotPage/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
      <footer className="app-footer"><span>ZENSAFE · PUBLIC SAFETY INTELLIGENCE</span><span>Designed for faster, informed response</span></footer>
    </div>
  </div>;
}
