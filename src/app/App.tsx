import { useEffect, useState } from "react";
import { dashboardProvider } from "../services/dashboard-provider";
import type { DashboardSnapshot } from "../demo/types";
import LandingPage from "../features/marketing/LandingPage";

const navigation = [
  { section: "WORKSPACE", items: [["Overview", "◫"], ["Bookings", "▦"], ["Calendar", "▤"], ["Locations & resources", "⌖"], ["Memberships", "◎"]] },
  { section: "OPERATIONS", items: [["People & access", "♙"], ["Maintenance", "⌁"], ["Finance", "↗"], ["Reports", "▥"]] },
  { section: "MANAGEMENT", items: [["Organization", "⌂"], ["Settings", "⚙"]] }
];

const money = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

export default function App() {
  const [screen, setScreen] = useState<"marketing" | "workspace">("marketing");
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState("Workspace administrator");
  const [notice, setNotice] = useState("");

  useEffect(() => { void dashboardProvider.getSnapshot().then(setSnapshot); }, []);

  if (screen === "marketing") return <LandingPage onEnter={() => setScreen("workspace")} />;

  const choose = (item: string) => {
    setActive(item);
    setMenuOpen(false);
    if (item !== "Overview") setNotice(`${item} workspace preview is being prepared.`);
    else setNotice("");
  };

  return <div className="app-frame">
    <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
      <a className="brand" href="#" onClick={e => { e.preventDefault(); choose("Overview"); }}>
        <span className="brand-symbol"><span /></span>
        <span className="brand-copy"><strong>corporate<span>sharing</span></strong><small>PROPERTY OPERATIONS</small></span>
      </a>
      <div className="workspace-switch"><span className="workspace-avatar">CS</span><span><b>Corporate Sharing</b><small>Organization workspace</small></span><span className="chevron">⌄</span></div>
      <div className="nav-scroll">{navigation.map(group => <div className="nav-group" key={group.section}>
        <p>{group.section}</p>
        {group.items.map(([label, icon]) => <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => choose(label)}><span className="nav-icon">{icon}</span>{label}{label === "Maintenance" && <i className="nav-count">7</i>}</button>)}
      </div>)}</div>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-orbit">✳</span><b>Need a hand?</b><small>Explore the workspace guide</small><button onClick={() => setNotice("The workspace guide will be available in the help centre.")}>Open help centre ↗</button></div><div className="profile"><div className="profile-avatar">AM</div><span><b>Abilash Mukundan</b><small>Organization admin</small></span><button aria-label="Profile menu">···</button></div></div>
    </aside>
    {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button><button className="public-link" onClick={() => setScreen("marketing")}>↖ Public site</button><div className="breadcrumbs"><span>Corporate Sharing</span><b>/</b><strong>{active}</strong></div><div className="top-actions"><span className="demo-pill"><i /> DEMO ENVIRONMENT</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You are all caught up on notifications.")}>♧<i /></button><div className="role-select"><label htmlFor="role">VIEW AS</label><select id="role" value={role} onChange={e => setRole(e.target.value)}><option>Workspace administrator</option><option>Property manager</option><option>Reception & security</option><option>Finance administrator</option><option>Workspace member</option><option>Property owner</option><option>Resident / tenant</option><option>Vendor / technician</option></select></div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span /> THURSDAY, JANUARY 01, 2027</div><h1>Good morning, Abilash<span>.</span></h1><p>Here’s what’s happening across your workspaces today.</p></div><button className="primary-button" onClick={() => setNotice("New booking flow opened in this prototype preview.")}><span>＋</span> Create booking <b>↗</b></button></div>
        {notice && <div className="notice"><span>✳</span>{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
        {!snapshot ? <div className="loading-panel">Preparing your workspace…</div> : active === "Overview" ? <>
          <section className="metric-grid">
            <article className="metric-card featured"><div className="metric-top"><span>MONTH-TO-DATE REVENUE</span><span className="metric-icon">↗</span></div><strong>{money(snapshot.monthlyRevenue)}</strong><div className="metric-foot"><span className="positive">↗ 12.8%</span><span>compared to last month</span></div><div className="sparkline"><svg viewBox="0 0 240 42" preserveAspectRatio="none"><path d="M0 34 C18 30 22 35 39 25 S65 31 80 21 S105 25 121 14 S150 24 166 13 S192 17 208 7 S225 11 240 2" /></svg></div></article>
            <article className="metric-card"><div className="metric-top"><span>SPACE OCCUPANCY</span><span className="metric-icon">⌖</span></div><strong>{snapshot.occupancy}<small>%</small></strong><div className="metric-foot"><span className="positive">9 of 12 seats</span><span>currently in use</span></div><div className="progress"><i style={{width:`${snapshot.occupancy}%`}} /></div></article>
            <article className="metric-card"><div className="metric-top"><span>ACTIVE BOOKINGS</span><span className="metric-icon">▦</span></div><strong>18</strong><div className="metric-foot"><span className="neutral">+3 today</span><span>across 2 locations</span></div><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="metric-card"><div className="metric-top"><span>OPEN SERVICE REQUESTS</span><span className="metric-icon">⌁</span></div><strong>{snapshot.openRequests}</strong><div className="metric-foot"><span className="attention">2 need attention</span><span>across your properties</span></div><div className="request-line"><i/><i/><i/><i/><i/><i/><i/></div></article>
          </section>
          <section className="overview-grid">
            <article className="panel locations-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR PORTFOLIO</span><h2>Workspace locations</h2></div><button className="text-button" onClick={() => choose("Locations & resources")}>View locations ↗</button></div><div className="location-list">{snapshot.locations.map((loc, index) => <div className="location-row" key={loc.id}><div className={`location-art art-${index+1}`}><span>{index === 0 ? "01" : "02"}</span><i /></div><div className="location-info"><b>{loc.name}</b><small>{loc.address}</small><div className="location-meta"><span className="status-dot" />{loc.status}<span>·</span>{loc.rooms} meeting room</div></div><div className="occupancy-info"><b>{loc.occupiedSeats}<span> / 6</span></b><small>seats in use</small><div className="tiny-progress"><i style={{width:`${loc.occupiedSeats/6*100}%`}}/></div></div><button className="row-arrow" aria-label={`Open ${loc.name}`} onClick={() => choose("Locations & resources")}>↗</button></div>)}</div><div className="location-summary"><span><i/> 2 locations operational</span><span>12 seats <b>·</b> 2 meeting rooms</span></div></article>
            <article className="panel schedule-panel"><div className="panel-heading"><div><span className="section-kicker">THE DAY AHEAD</span><h2>Today at a glance</h2></div><button className="round-arrow" onClick={() => choose("Calendar")} aria-label="Open calendar">↗</button></div><div className="schedule-date"><b>01</b><span>THURSDAY<br/><strong>JANUARY 2027</strong></span><span className="date-line"/></div><div className="schedule-stats"><div><b>08</b><small>Bookings</small></div><div><b>06</b><small>Check-ins</small></div><div><b>02</b><small>Room sessions</small></div></div><div className="schedule-note"><span>✦</span><p><b>A good day to get things done.</b><br/>Your spaces are ready for the day.</p></div></article>
          </section>
          <section className="panel bookings-panel"><div className="panel-heading"><div><span className="section-kicker">LIVE WORKSPACE ACTIVITY</span><h2>Upcoming bookings</h2></div><button className="text-button" onClick={() => choose("Bookings")}>All bookings ↗</button></div><div className="table-wrap"><table><thead><tr><th>BOOKING</th><th>RESOURCE</th><th>LOCATION</th><th>WHEN</th><th>AMOUNT</th><th>STATUS</th><th/></tr></thead><tbody>{snapshot.bookings.map(booking => <tr key={booking.id}><td><b>{booking.customer}</b><small>{booking.id}</small></td><td>{booking.resource}</td><td>{booking.location}</td><td><b>{booking.date}</b><small>{booking.time}</small></td><td className="amount">{money(booking.amount)}</td><td><span className={`booking-status ${booking.status.toLowerCase().replaceAll(" ","-")}`}>{booking.status}</span></td><td><button className="row-arrow" aria-label={`View booking ${booking.id}`} onClick={() => setNotice(`Booking ${booking.id} selected.`)}>↗</button></td></tr>)}</tbody></table></div></section>
          <footer className="page-footer"><span>Corporate Sharing <b>·</b> Workspace operations, in harmony.</span><span>Demo data · Changes are local to this preview</span></footer>
        </> : <section className="placeholder-view"><div className="placeholder-symbol">✳</div><span className="section-kicker">WORKSPACE MODULE</span><h2>{active}</h2><p>This module is part of the Corporate Sharing prototype scope. Its role-aware workflow and connected demo states will be built in the next implementation stages.</p><button className="secondary-button" onClick={() => choose("Overview")}>← Back to overview</button></section>}
      </div>
    </main>
  </div>;
}