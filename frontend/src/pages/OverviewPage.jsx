import { useEffect, useMemo, useState } from "react";
import { Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Camera, CheckCircle2, Clock3, RadioTower, RefreshCw, ShieldAlert, Zap } from "lucide-react";
import PageShell from "../components/common/PageShell";
import { apiFetch, backendConfigured } from "../lib/api";
import seedStats from "../../../backend/data/dashboardStats.json";

const iconMap = { "Total Alerts Today": Zap, "Resolved Alerts": CheckCircle2, "Pending Alerts": Clock3, "Critical Alerts": ShieldAlert, "Total Cameras": Camera, "Active Cameras": RadioTower, "Offline Cameras": AlertTriangle, "Cameras with Active Alerts": Activity };
const tones = ["green","blue","amber","red"];
const series = [32,43,38,56,46,65,58,75,61,83,72,91];
const categories = [{name:"Suspicious activity",value:38,color:"#62d9b1"},{name:"Public disturbance",value:25,color:"#79a8ff"},{name:"Traffic incidents",value:21,color:"#e9b96e"},{name:"Other",value:16,color:"#a98af7"}];

export default function OverviewPage() {
  const [stats,setStats] = useState(seedStats);
  const [loading,setLoading] = useState(false);
  const [apiError,setApiError] = useState("");
  const [lastUpdated,setLastUpdated] = useState(null);
  const refresh = async () => {
    if (!backendConfigured) { setApiError("Preview mode · Set VITE_API_URL to connect the live API."); return; }
    setLoading(true);
    try { const data = await apiFetch("/api/dashboard/fetch-stats"); if (Array.isArray(data)) setStats(data); setApiError(""); setLastUpdated(new Date()); }
    catch (error) { setApiError(error.message || "Could not load live statistics."); }
    finally { setLoading(false); }
  };
  useEffect(() => { refresh(); }, []);
  const cameraStats = useMemo(() => ({active:stats.find(x=>x.name==="Active Cameras")?.value ?? 0,total:stats.find(x=>x.name==="Total Cameras")?.value ?? 0}),[stats]);
  return <PageShell eyebrow="COMMAND CENTRE / OVERVIEW" title="Situational overview" description="A unified view of alerts, camera coverage and response activity." action={<button className="button" onClick={refresh} disabled={loading}><RefreshCw size={14} className={loading?"spin":""}/>{loading?"Refreshing":"Refresh data"}</button>}>
    {apiError && <div className="notice"><Activity size={15}/><span>{apiError}</span></div>}
    <div className="overview-banner"><div><div className="banner-kicker"><span className="pulse-dot"/> MONITORING OVERVIEW</div><h2>Stay ahead of every signal.</h2><p>Monitor activity across the network and keep response teams informed.</p></div><div className="banner-orbit"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core"><ShieldAlert size={31}/></div><span className="orbit-ping ping-one"/><span className="orbit-ping ping-two"/></div></div>
    <div className="stats-grid">{stats.slice(0,8).map((stat,index)=>{const Icon=iconMap[stat.name]||Activity;const tone=tones[index%tones.length];return <article className={`card stat-card tone-${tone}`} key={stat.name}><div className="stat-head"><div className="stat-icon"><Icon size={17}/></div><span className="stat-trend">{index===2||index===5?<ArrowDownRight size={13}/>:<ArrowUpRight size={13}/>} <span>{index===2?"Attention":index===5?"Monitor":"Tracked"}</span></span></div><div className="stat-label">{stat.name}</div><div className="stat-value">{Number(stat.value).toLocaleString("en-IN")}</div><div className="stat-foot">{stat.name.includes("Camera")?"Network coverage":"Incident activity"}</div></article>})}</div>
    <div className="dashboard-grid">
      <section className="card chart-card"><div className="card-topline"><div><h2 className="card-title">Activity trend</h2><p className="card-subtitle">Illustrative weekly signal volume</p></div><span className="pill">7 day view</span></div><div className="trend-chart"><div className="chart-ylabels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="trend-plot"><div className="trend-gridlines"><i/><i/><i/><i/><i/></div><div className="trend-bars">{series.map((v,i)=><div className="trend-bar-wrap" key={i}><div className="trend-bar" style={{height:`${v}%`}}/><span>{["M","T","W","T","F","S","S","M","T","W","T","F"][i]}</span></div>)}</div></div></div><div className="chart-legend"><span><i className="legend-dot green-dot"/> Alert volume</span><span>Illustrative sample, not a live historical feed</span></div></section>
      <section className="card chart-card"><div className="card-topline"><div><h2 className="card-title">Incident mix</h2><p className="card-subtitle">Example category distribution</p></div><span className="muted tiny">SAMPLE</span></div><div className="category-layout"><div className="donut-chart"><div className="donut-inner"><strong>100%</strong><small>Sample mix</small></div></div><div className="split-list">{categories.map(item=><div className="split-row" key={item.name}><span><i className="legend-dot" style={{background:item.color}}/>{item.name}</span><strong>{item.value}%</strong><div className="progress-track"><div className="progress-fill" style={{width:`${item.value}%`,background:item.color}}/></div></div>)}</div></div><p className="data-disclaimer">Category breakdown is placeholder content pending a live analytics feed.</p></section>
    </div>
    <div className="section-row"><div><h2>Network health</h2><p className="card-subtitle">Camera availability snapshot</p></div><span className="pill"><span className="pulse-dot"/> {cameraStats.total?Math.round(cameraStats.active/cameraStats.total*100):0}% active</span></div>
    <section className="card network-card"><div><div className="network-number">{cameraStats.active.toLocaleString("en-IN")}<small> / {cameraStats.total.toLocaleString("en-IN")}</small></div><p className="muted tiny">Active cameras in configured dataset</p></div><div className="network-track"><div className="network-fill" style={{width:`${cameraStats.total?Math.min(100,cameraStats.active/cameraStats.total*100):0}%`}}/></div><div className="network-meta"><span><i className="legend-dot green-dot"/> Active</span><span><i className="legend-dot amber-dot"/> Offline / unavailable</span></div></section>
    <div className="updated-at">{lastUpdated? `Live API updated ${lastUpdated.toLocaleTimeString()}` : backendConfigured?"Waiting for live API":"Preview dataset · not live operational data"}</div>
  </PageShell>;
}
