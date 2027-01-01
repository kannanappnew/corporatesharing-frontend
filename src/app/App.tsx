import { useEffect, useMemo, useState } from "react";
import { dashboardProvider } from "../services/dashboard-provider";
import type { Booking, DashboardSnapshot, ResourceBlock } from "../demo/types";
import { defaultRole, demoRoles, type DemoRoleId } from "../demo/roles";
import LandingPage from "../features/marketing/LandingPage";
import BookingWorkspace from "../features/bookings/BookingWorkspace";
import CoworkingAdmin from "../features/bookings/CoworkingAdmin";
import FinanceWorkspace from "../features/finance/FinanceWorkspace";
import PropertyWorkspace from "../features/properties/PropertyWorkspace";
import MaintenanceWorkspace from "../features/maintenance/MaintenanceWorkspace";
import PeopleWorkspace from "../features/people/PeopleWorkspace";
import VisitorWorkspace from "../features/visitors/VisitorWorkspace";
import CommunicationsWorkspace from "../features/communications/CommunicationsWorkspace";
import DocumentsWorkspace from "../features/documents/DocumentsWorkspace";
import ProcurementWorkspace from "../features/procurement/ProcurementWorkspace";
import CommunityWorkspace from "../features/community/CommunityWorkspace";
import PropertyFinanceWorkspace from "../features/finance/PropertyFinanceWorkspace";

export default function App() {
  const [screen, setScreen] = useState<"marketing" | "workspace">("marketing");
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleId, setRoleId] = useState<DemoRoleId>(defaultRole);
  const [notice, setNotice] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blocks, setBlocks] = useState<ResourceBlock[]>([]);
  const role = useMemo(() => demoRoles.find(item => item.id === roleId) ?? demoRoles[0], [roleId]);
  useEffect(() => { void dashboardProvider.getSnapshot().then(data => { setSnapshot(data); setBookings(data.bookings); }); }, []);
  if (screen === "marketing") return <LandingPage onEnter={() => setScreen("workspace")} />;

  const chooseRole = (id: DemoRoleId) => {
    const next = demoRoles.find(item => item.id === id);
    setRoleId(id); setActive("Overview"); setMenuOpen(false);
    setNotice(next ? "Demo view changed to " + next.label + ". Navigation and workspace data now reflect this role." : "");
  };
  const choose = (item: string) => { setActive(item); setMenuOpen(false); setNotice(""); };
  const isOverview = active === "Overview";

  return <div className="app-frame">
    <aside className={"sidebar " + (menuOpen ? "sidebar-open" : "")}>
      <a className="brand" href="#" onClick={e => { e.preventDefault(); choose("Overview"); }}><span className="brand-symbol"><span /></span><span className="brand-copy"><strong>corporate<span>sharing</span></strong><small>PROPERTY OPERATIONS</small></span></a>
      <div className="workspace-switch"><span className="workspace-avatar">CS</span><span><b>Corporate Sharing</b><small>{role.subtitle}</small></span><span className="chevron">⌄</span></div>
      <div className="nav-scroll">{role.groups.map(group => <div className="nav-group" key={group.section}><p>{group.section}</p>{group.items.map(([label, icon]) => <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => choose(label)}><span className="nav-icon">{icon}</span>{label}{label === "Maintenance" && <i className="nav-count">7</i>}</button>)}</div>)}</div>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-orbit">✳</span><b>Need a hand?</b><small>Explore the workspace guide</small><button onClick={() => setNotice("The workspace guide will be available in the help centre.")}>Open help centre ↗</button></div><div className="profile"><div className="profile-avatar">AM</div><span><b>Abilash Mukundan</b><small>{role.label}</small></span><button aria-label="Profile menu" onClick={() => setNotice("Profile settings are part of the upcoming account module.")}>···</button></div></div>
    </aside>
    {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button><button className="public-link" onClick={() => setScreen("marketing")}>↖ Public site</button><div className="breadcrumbs"><span>Corporate Sharing</span><b>/</b><strong>{active}</strong></div><div className="top-actions"><span className="demo-pill"><i /> DEMO ENVIRONMENT</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You are all caught up on notifications.")}>♧<i /></button><div className="role-select"><label htmlFor="role">SWITCH DEMO ROLE</label><select id="role" value={roleId} onChange={e => chooseRole(e.target.value as DemoRoleId)}>{demoRoles.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span /> DEMO WORKSPACE · KOZHIKODE</div><h1>{isOverview ? role.greeting : active}<span>.</span></h1><p>{isOverview ? role.description : "Explore the " + active.toLowerCase() + " workspace for the " + role.label.toLowerCase() + " role."}</p></div><button className="primary-button" onClick={() => active === "Overview" && (roleId === "organization" || roleId === "member") ? choose("Bookings") : setNotice(active + " action opened in the local demo. No real transaction will be created.")}><span>＋</span> {roleId === "member" ? "Find a space" : roleId === "vendor" ? "Update job" : roleId === "finance" ? "New entry" : roleId === "reception" ? "Register visitor" : "Quick action"} <b>↗</b></button></div>
        {notice && <div className="notice"><span>✳</span>{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
        {!snapshot ? <div className="loading-panel">Preparing your workspace…</div> : <>
          {isOverview ? <>
            <section className="metric-grid role-metric-grid">{role.metrics.map((metric, index) => <article className={index === 0 ? "metric-card featured" : "metric-card"} key={metric.label}><div className="metric-top"><span>{metric.label}</span><span className="metric-icon">{["↗","⌖","▦","⌁"][index]}</span></div><strong>{metric.value}</strong><div className="metric-foot"><span className={metric.tone === "attention" ? "attention" : metric.tone === "positive" ? "positive" : "neutral"}>{metric.detail}</span></div></article>)}</section>
            <section className="role-overview-grid">
              <article className="panel role-tasks"><div className="panel-heading"><div><span className="section-kicker">YOUR WORK QUEUE</span><h2>{roleId === "member" || roleId === "resident" ? "Your next steps" : "Priority items"}</h2></div><span className="task-count">{role.tasks.length} items</span></div>{role.tasks.map((task, index) => <div className="role-task" key={task.title}><span className={task.status.toLowerCase().includes("due") || task.status.toLowerCase().includes("action") ? "task-index task-warn" : "task-index"}>0{index + 1}</span><div><b>{task.title}</b><small>{task.detail}</small></div><span className="task-status">{task.status}</span></div>)}</article>
              <article className="panel role-context"><span className="section-kicker">{roleId === "organization" ? "YOUR PORTFOLIO" : "WORKSPACE CONTEXT"}</span><h2>{roleId === "organization" ? "Two locations. One view." : role.subtitle}</h2><p>{roleId === "organization" ? "The coworking demo is configured with six seats and one meeting room at each location. Location 02 includes additional rentable space." : role.description}</p>{roleId === "organization" || roleId === "property" ? snapshot.locations.map(location => <div className="context-location" key={location.id}><span className="context-dot"/><div><b>{location.name.replace("Corporate Sharing · ","")}</b><small>{location.occupiedSeats} of 6 seats in use · {location.rooms} meeting room</small></div><span>{location.status}</span></div>) : <div className="context-callout"><span>✳</span><div><b>Role-aware demo workspace</b><small>Navigation and overview metrics are tailored to this stakeholder. Data is illustrative and local to this prototype.</small></div></div>}</article>
            </section>
          </> : active === "Bookings" ? <BookingWorkspace snapshot={snapshot} bookings={bookings} blocks={blocks} onBookingsChange={setBookings} onNotice={setNotice} /> : active === "Calendar" ? <CoworkingAdmin bookings={bookings} blocks={blocks} onBlocksChange={setBlocks} initialTab="availability" onNotice={setNotice} /> : active === "Memberships" ? <CoworkingAdmin bookings={bookings} blocks={blocks} onBlocksChange={setBlocks} initialTab="memberships" onNotice={setNotice} /> : ["Properties & units","My properties","Occupancy","Buildings & units","Locations & resources"].includes(active) ? <PropertyWorkspace onNotice={setNotice} /> : active === "Service requests" ? (roleId === "property" ? <MaintenanceWorkspace onNotice={setNotice} /> : <CommunicationsWorkspace initialTab="Service requests" onNotice={setNotice} />) : ["Maintenance","Assets","Inspections","Assigned jobs","SLA calendar","Work history"].includes(active) ? <MaintenanceWorkspace onNotice={setNotice} /> : ["Check-ins","Visitors","Access log","Deliveries"].includes(active) ? <VisitorWorkspace onNotice={setNotice} /> : ["Announcements","Help requests"].includes(active) ? <CommunicationsWorkspace initialTab={active === "Announcements" ? "Announcements" : "Service requests"} onNotice={setNotice} /> : ["Documents","Document centre","Agreements","Compliance documents"].includes(active) ? <DocumentsWorkspace onNotice={setNotice} /> : ["Procurement","Vendors","Purchase requests","Purchase orders","Inventory","Stock movements"].includes(active) ? <ProcurementWorkspace onNotice={setNotice} /> : ["Amenity reservations","Move management","Community events"].includes(active) ? <CommunityWorkspace initialTab={active === "Amenity reservations" ? "Amenities" : active === "Move management" ? "Move management" : "Community events"} onNotice={setNotice} /> : ["People & access","My unit","Membership","Site access","Organizations"].includes(active) ? <PeopleWorkspace onNotice={setNotice} /> : ["Property finance","Charges & dues","Deposits","Owner statements","CAM & budgets"].includes(active) ? <PropertyFinanceWorkspace onNotice={setNotice} /> : (roleId === "finance" || ["Finance","Collections","Receivables","Payables","Journal entries","Accounts & ledgers","Reconciliation","Income statements","Payments & dues","Invoices"].includes(active)) ? <FinanceWorkspace onNotice={setNotice} /> : <section className="panel module-preview"><div className="module-header"><div><span className="section-kicker">{role.label.toUpperCase()} WORKSPACE</span><h2>{active}</h2><p>{role.description}</p></div><span className="module-demo">DEMO DATA</span></div><div className="module-summary"><div><span>WORKSPACE ROLE</span><b>{role.label}</b></div><div><span>AVAILABLE ACTIONS</span><b>{active === "Finance" || active.includes("ledger") ? "Review · Reconcile · Report" : "View · Update · Track"}</b></div><div><span>DATA MODE</span><b>Local prototype only</b></div></div><div className="module-note"><span>✳</span><div><b>{active} is in the role-specific prototype scope.</b><p>This screen is connected to the selected stakeholder navigation. Detailed tables, forms and workflow states will be added module by module; no live records or transactions are changed here.</p></div></div><button className="secondary-button" onClick={() => choose("Overview")}>← Back to {role.label} overview</button></section>}
          <footer className="page-footer"><span>Corporate Sharing <b>·</b> Workspace operations, in harmony.</span><span>Illustrative demo data · No live transactions</span></footer>
        </>}
      </div>
    </main>
  </div>;
}
