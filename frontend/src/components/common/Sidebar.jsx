import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ShieldEllipsis, X } from "lucide-react";
import { NAV_ITEMS } from "../../App";

export default function Sidebar({ open = false, onClose = () => {} }) {
  const location = useLocation();
  return <>
    {open && <button className="mobile-scrim" onClick={onClose} aria-label="Close navigation"/>}
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand-lockup">
        <div className="brand-mark"><ShieldEllipsis size={23}/></div>
        <div className="brand-word">ZEN<span>SAFE</span><small>SAFETY INTELLIGENCE</small></div>
        <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={18}/></button>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="primary-nav">
        {NAV_ITEMS.map(({label,path,icon:Icon}) => <Link key={path} to={path} onClick={onClose} className={`nav-link ${location.pathname === path ? "active" : ""}`}>
          <Icon size={18}/><span>{label}</span>{label === "Live alerts" && <i className="nav-live"/>}
        </Link>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="system-card"><div className="system-card-top"><span className="pulse-dot"/> SYSTEM STATUS</div><strong>API connection configurable</strong><small>Connect a production backend for live data</small></div>
        <div className="profile-row"><div className="avatar">ZS</div><div><strong>ZenSafe Admin</strong><small>Command workspace</small></div><ArrowUpRight size={15}/></div>
      </div>
    </aside>
  </>;
}
