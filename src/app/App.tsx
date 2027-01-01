import { useEffect, useMemo, useRef, useState } from "react";
import { dashboardProvider } from "../services/dashboard-provider";
import type { Booking, DashboardSnapshot, ResourceBlock } from "../demo/types";
import { defaultRole, demoRoles, type DemoRoleId } from "../demo/roles";
import { getNavigationModule, navigationModules } from "../demo/module-registry";
import ModuleConfigurationWorkspace from "../features/configuration/ModuleConfigurationWorkspace";
import RoleModuleAccessWorkspace from "../features/configuration/RoleModuleAccessWorkspace";
import LocationConfigurationWorkspace from "../features/configuration/LocationConfigurationWorkspace";
import OrganizationSettingsWorkspace from "../features/configuration/OrganizationSettingsWorkspace";
import EntityPortfolioWorkspace from "../features/configuration/EntityPortfolioWorkspace";
import PlatformAdminWorkspace from "../features/configuration/PlatformAdminWorkspace";
import PropertyHierarchyWorkspace from "../features/properties/PropertyHierarchyWorkspace";
import ResourceAvailabilityWorkspace from "../features/bookings/ResourceAvailabilityWorkspace";
import PricingRulesWorkspace from "../features/bookings/PricingRulesWorkspace";
import PaymentsWorkspace from "../features/bookings/PaymentsWorkspace";
import AccountingLedgerWorkspace from "../features/finance/AccountingLedgerWorkspace";
import {makeJournal,type JournalEntry,type LedgerLine,type LedgerDimensions} from "../demo/accounting-ledger";
import { isAccountingPeriod, periodIsBalanced } from "../demo/accounting-period";
import type {InvoicePayment} from "../demo/payment-types";
import { defaultPricingRules, type PricingRules } from "../demo/pricing-rules";
import { defaultOrganizationSettings, type OrganizationSettings } from "../demo/organization-settings";
import LandingPage from "../features/marketing/LandingPage";
import BookingWorkspace from "../features/bookings/BookingWorkspace";
import CoworkingAdmin from "../features/bookings/CoworkingAdmin";
import FinanceWorkspace from "../features/finance/FinanceWorkspace";
import PropertyWorkspace from "../features/properties/PropertyWorkspace";
import PropertyLifecycleWorkspace from "../features/properties/PropertyLifecycleWorkspace";
import MaintenanceWorkspace from "../features/maintenance/MaintenanceWorkspace";
import PeopleWorkspace from "../features/people/PeopleWorkspace";
import VisitorWorkspace from "../features/visitors/VisitorWorkspace";
import ReceptionSecurityWorkspace from "../features/visitors/ReceptionSecurityWorkspace";
import { isReceptionSecurityRoute } from "../demo/reception-routing";
import { isPropertyLifecycleRoute } from "../demo/property-lifecycle-routing";
import CommunicationsWorkspace from "../features/communications/CommunicationsWorkspace";
import DocumentsWorkspace from "../features/documents/DocumentsWorkspace";
import ProcurementWorkspace from "../features/procurement/ProcurementWorkspace";
import CommunityWorkspace from "../features/community/CommunityWorkspace";
import PropertyFinanceWorkspace from "../features/finance/PropertyFinanceWorkspace";
import OperationalWorkspace from "../features/shared/OperationalWorkspace";
import ReportsWorkspace from "../features/reports/ReportsWorkspace";
import MemberPortalWorkspace from "../features/members/MemberPortalWorkspace";
import CommercialTenantPortalWorkspace from "../features/members/CommercialTenantPortalWorkspace";
import VendorTechnicianWorkspace from "../features/maintenance/VendorTechnicianWorkspace";
import OwnerResidentPortalWorkspace from "../features/portals/OwnerResidentPortalWorkspace";
import { isOwnerResidentPortalRoute } from "../demo/portal-routing";
import { isMemberPortalRoute } from "../demo/member-routing";
import { isVendorPortalRoute } from "../demo/vendor-routing";
import { isCommercialTenantPortalRoute } from "../demo/commercial-tenant-routing";
import NotificationCenter from "../features/communications/NotificationCenter";

export default function App() {
  const [screen, setScreen] = useState<"marketing" | "workspace">("marketing");
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [loadError, setLoadError] = useState("");
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleId, setRoleId] = useState<DemoRoleId>(defaultRole);
  const [navigation, setNavigation] = useState(() => demoRoles.map(item => ({ id: item.id, groups: item.groups.map(group => ({ section: group.section, items: group.items.map(([label, icon]) => [label, icon] as [string, string]) })) })));
  const [navigationEditorOpen, setNavigationEditorOpen] = useState(false);
  const navigationEditorRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!navigationEditorOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = navigationEditorRef.current;
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])') ?? []).filter(element => !element.hasAttribute("hidden"));
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setNavigationEditorOpen(false); return; }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) { event.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("keydown", onKeyDown); previousFocus?.focus(); };
  }, [navigationEditorOpen]);
  const [enabledModuleIds, setEnabledModuleIds] = useState(() => navigationModules.map(module => module.id));
  const [roleModuleAssignments, setRoleModuleAssignments] = useState<Record<string,string[]>>(() => Object.fromEntries(demoRoles.map(item => [item.id, [...new Set(item.groups.flatMap(group => group.items.map(([label]) => getNavigationModule(label).id)))]])));
  const [activeLocationId, setActiveLocationId] = useState("loc-01");
  const [locationConfigurations, setLocationConfigurations] = useState<Record<string,{enabledModuleIds:string[];roleAssignments:Record<string,string[]>}>>({});
  const [organizationSettings, setOrganizationSettings] = useState<OrganizationSettings>(defaultOrganizationSettings);
  const [pricingRules, setPricingRules] = useState<PricingRules>(defaultPricingRules);
  const [invoicePayments, setInvoicePayments] = useState<InvoicePayment[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [closedAccountingPeriods,setClosedAccountingPeriods] = useState<string[]>([]);
  const postLedgerJournal = (sourceId:string,memo:string,lines:LedgerLine[],dimensions?:LedgerDimensions):boolean => { try { const fingerprint=JSON.stringify(lines.map(line=>({accountCode:line.accountCode,debit:line.debit,credit:line.credit})).sort((a,b)=>a.accountCode.localeCompare(b.accountCode)));if(journalEntries.some(entry=>entry.sourceId===sourceId&&entry.memo===memo&&JSON.stringify(entry.lines.map(line=>({accountCode:line.accountCode,debit:line.debit,credit:line.credit})).sort((a,b)=>a.accountCode.localeCompare(b.accountCode)))===fingerprint)){setNotice("Duplicate journal posting blocked for this source and transaction.");return false;}const period=new Date().toISOString().slice(0,7);if(closedAccountingPeriods.includes(period)){setNotice("Posting blocked: the current accounting period is closed.");return false;}setJournalEntries(current=>[makeJournal(sourceId,memo,lines,current.length+1,dimensions??{legalEntityId:"le-demo-01",propertyId:null}),...current]);return true; } catch { setNotice("Accounting posting rejected: journal lines are invalid or unbalanced.");return false; } };
  const [notice, setNotice] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blocks, setBlocks] = useState<ResourceBlock[]>([]);
  const role = useMemo(() => demoRoles.find(item => item.id === roleId) ?? demoRoles[0], [roleId]);
  const activeLocationConfig = locationConfigurations[activeLocationId];
  const roleGroups = (navigation.find(item => item.id === roleId)?.groups ?? role.groups).map(group => ({ ...group, items: group.items.filter(([label]) => { const id=getNavigationModule(label).id; return enabledModuleIds.includes(id) && (roleModuleAssignments[roleId] ?? []).includes(id) && (!activeLocationConfig || (activeLocationConfig.enabledModuleIds.includes(id) && (activeLocationConfig.roleAssignments[roleId] ?? []).includes(id))); }) }));
  const loadDashboard = () => { setLoadError(""); void dashboardProvider.getSnapshot().then(data => { setSnapshot(data); setBookings(data.bookings); setLocationConfigurations(Object.fromEntries(data.locations.map(location=>[location.id,{enabledModuleIds:navigationModules.map(module=>module.id),roleAssignments:Object.fromEntries(demoRoles.map(item=>[item.id,[...new Set(item.groups.flatMap(group=>group.items.map(([label])=>getNavigationModule(label).id)))]]))}]))); if(data.locations[0])setActiveLocationId(data.locations[0].id); }).catch(() => setLoadError("The demo workspace could not be loaded. Check the provider and try again.")); };
  useEffect(() => { loadDashboard(); }, []);

  // Shared keyboard and focus handling for feature dialogs. The navigation editor
  // keeps its dedicated implementation; this covers the remaining workspace dialogs.
  useEffect(() => {
    const selector = '[role="dialog"][aria-modal="true"]:not(.navigation-editor)';
    const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let lastOutside: HTMLElement | null = null;
    let activeDialog: HTMLElement | null = null;
    let wasOpen = false;
    const dialogs = () => Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(node => node.getClientRects().length > 0);
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && !target.closest(selector)) lastOutside = target;
    };
    const sync = () => {
      const current = dialogs().at(-1) ?? null;
      if (current && current !== activeDialog) {
        activeDialog = current;
        wasOpen = true;
        const first = current.querySelector<HTMLElement>(focusable);
        (first ?? current).focus();
      } else if (!current && wasOpen) {
        activeDialog = null;
        wasOpen = false;
        if (lastOutside?.isConnected) lastOutside.focus();
      }
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    const onKeyDown = (event: KeyboardEvent) => {
      const current = dialogs().at(-1);
      if (!current) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        const close = current.querySelector<HTMLElement>('[aria-label*="Close"], .modal-close, .visitor-modal-head button');
        const cancel = current.querySelector<HTMLElement>('.modal-actions .secondary-button, .visitor-modal-actions .secondary-button, button[data-dialog-cancel]');
        (close ?? cancel)?.click();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = Array.from(current.querySelectorAll<HTMLElement>(focusable)).filter(node => node.getClientRects().length > 0);
      if (!items.length) { event.preventDefault(); current.focus(); return; }
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !current.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !current.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('keydown', onKeyDown);
    sync();
    return () => { observer.disconnect(); document.removeEventListener('focusin', onFocusIn); document.removeEventListener('keydown', onKeyDown); };
  }, []);
  if (screen === "marketing") return <LandingPage onEnter={() => setScreen("workspace")} />;

  const chooseRole = (id: DemoRoleId) => {
    const next = demoRoles.find(item => item.id === id);
    setRoleId(id); setActive("Overview"); setMenuOpen(false);
    setNotice(next ? "Demo view changed to " + next.label + ". Navigation and workspace data now reflect this role." : "");
  };
  const choose = (item: string) => { setActive(item); setMenuOpen(false); setNotice(""); };
  const moveNavigationItem = (section: string, label: string, direction: -1 | 1) => setNavigation(current => current.map(item => { if (item.id !== roleId) return item; return { ...item, groups: item.groups.map(group => { if (group.section !== section) return group; const index = group.items.findIndex(entry => entry[0] === label); const target = index + direction; if (index < 0 || target < 0 || target >= group.items.length) return group; const items = [...group.items]; [items[index], items[target]] = [items[target], items[index]]; return { ...group, items }; }) }; }));
  const isOverview = active === "Overview";

  return <div className="app-frame">
    <aside className={"sidebar " + (menuOpen ? "sidebar-open" : "")}>
      <a className="brand" href="#" onClick={e => { e.preventDefault(); choose("Overview"); }}><span className="brand-symbol"><span /></span><span className="brand-copy"><strong>corporate<span>sharing</span></strong><small>PROPERTY OPERATIONS</small></span></a>
      <div className="workspace-switch"><span className="workspace-avatar">CS</span><span><b>Corporate Sharing</b><small>{role.subtitle}</small></span><span className="chevron">⌄</span></div>
      <div className="nav-scroll"><div className="sidebar-nav-tools"><button onClick={() => setNavigationEditorOpen(true)}>⚙ Customize navigation</button></div>{roleGroups.filter(group => group.items.length > 0).map(group => <div className="nav-group" key={group.section}><p>{group.section}</p>{group.items.map(([label, icon]) => <button key={label} title={getNavigationModule(label).description} className={active === label ? "nav-item active" : "nav-item"} onClick={() => choose(label)}><span className="nav-icon">{icon}</span>{label}{label === "Maintenance" && <i className="nav-count">7</i>}</button>)}</div>)}</div>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-orbit">✳</span><b>Need a hand?</b><small>Explore the workspace guide</small><button onClick={() => setNotice("The workspace guide will be available in the help centre.")}>Open help centre ↗</button></div><div className="profile"><div className="profile-avatar">AD</div><span><b>Alex Morgan</b><small>{role.label} · Demo</small></span><button aria-label="Profile menu" onClick={() => setNotice("Profile settings are part of the upcoming account module.")}>···</button></div></div>
    </aside>
    {navigationEditorOpen && <div className="modal-backdrop"><section ref={navigationEditorRef} tabIndex={-1} className="booking-modal navigation-editor" role="dialog" aria-modal="true" aria-labelledby="navigation-editor-title"><div className="modal-heading"><div><span className="section-kicker">WORKSPACE CONFIGURATION</span><h2 id="navigation-editor-title">Customize sidebar</h2><p>Choose which navigation links appear for {role.label}. Changes apply to this local demo session only.</p></div><button className="modal-close" onClick={() => setNavigationEditorOpen(false)}>×</button></div>{role.groups.map(group => <div className="navigation-editor-group" key={group.section}><h3>{group.section}</h3>{group.items.map(([label, icon]) => {const enabledItems=roleGroups.find(g=>g.section===group.section)?.items??[];const index=enabledItems.findIndex(x=>x[0]===label);return <div className="navigation-editor-item" key={label}><label title={getNavigationModule(label).description}><span>{icon} {label}<small className="module-category">{getNavigationModule(label).category}</small></span><input type="checkbox" checked={index>=0} onChange={event => setNavigation(current => current.map(item => item.id !== roleId ? item : ({...item,groups:item.groups.map(g=>g.section!==group.section?g:{...g,items:event.target.checked?[...g.items,[label,icon] as [string,string]]:g.items.filter(x=>x[0]!==label)})})))} /></label>{index>=0&&<span className="navigation-order-controls"><button type="button" aria-label={"Move "+label+" up"} disabled={index===0} onClick={()=>moveNavigationItem(group.section,label,-1)}>↑</button><button type="button" aria-label={"Move "+label+" down"} disabled={index===enabledItems.length-1} onClick={()=>moveNavigationItem(group.section,label,1)}>↓</button></span>}</div>;})}</div>)}<p className="booking-form-note">This prototype editor supports visibility and ordering changes. They remain in local memory for this session; database persistence, permission enforcement and tenant-specific menus require the backend.</p><div className="modal-actions"><button className="secondary-button" onClick={() => {setNavigation(current=>current.map(item=>item.id===roleId?{...item,groups:role.groups.map(group=>({section:group.section,items:group.items.map(([label,icon])=>[label,icon] as [string,string])}))}:item));}}>Reset role menu</button><button className="primary-button" onClick={() => setNavigationEditorOpen(false)}>Save for this session</button></div></section></div>}
    {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button><button className="public-link" onClick={() => setScreen("marketing")}>↖ Public site</button><div className="breadcrumbs"><span>Corporate Sharing</span><b>/</b><strong>{active}</strong></div><div className="top-actions"><span className="demo-pill"><i /> DEMO ENVIRONMENT</span><NotificationCenter onNotice={setNotice} />{snapshot && <div className="role-select location-select"><label htmlFor="active-location">ACTIVE LOCATION</label><select id="active-location" value={activeLocationId} onChange={event=>setActiveLocationId(event.target.value)}>{snapshot.locations.map(location=><option key={location.id} value={location.id}>{location.name.replace("Corporate Sharing · ","")}</option>)}</select></div>}<div className="role-select"><label htmlFor="role">SWITCH DEMO ROLE</label><select id="role" value={roleId} onChange={e => chooseRole(e.target.value as DemoRoleId)}>{demoRoles.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span /> DEMO WORKSPACE · KOZHIKODE</div><h1>{isOverview ? role.greeting : active}<span>.</span></h1><p>{isOverview ? role.description : "Explore the " + active.toLowerCase() + " workspace for the " + role.label.toLowerCase() + " role."}</p></div><button className="primary-button" onClick={() => active === "Overview" && (roleId === "organization" || roleId === "member") ? choose("Bookings") : setNotice(active + " action opened in the local demo. No real transaction will be created.")}><span>＋</span> {roleId === "member" ? "Find a space" : roleId === "vendor" ? "Update job" : roleId === "finance" ? "New entry" : roleId === "reception" ? "Register visitor" : "Quick action"} <b>↗</b></button></div>
        {notice && <div className="notice"><span>✳</span>{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
        {!snapshot ? <div className="loading-panel">{loadError ? <><b>Workspace unavailable</b><p>{loadError}</p><button className="primary-button" onClick={loadDashboard}>Retry loading ↻</button></> : "Preparing your workspace…"}</div> : <div className="workspace-content">{roleId === "platform" && ["Organizations","Subscriptions","Platform usage","Support queue","Integrations","Audit log","Plans & billing","Platform settings"].includes(active) ? <PlatformAdminWorkspace active={active} onNotice={setNotice} /> : active === "Module settings" && roleId === "organization" ? <ModuleConfigurationWorkspace enabledModuleIds={enabledModuleIds} onChange={setEnabledModuleIds} onNotice={setNotice} /> : active === "Role access" && roleId === "organization" ? <RoleModuleAccessWorkspace roles={demoRoles} assignments={roleModuleAssignments} onChange={(id,ids)=>setRoleModuleAssignments(current=>({...current,[id]:ids}))} onNotice={setNotice} /> : active === "Location configuration" && roleId === "organization" && snapshot ? <LocationConfigurationWorkspace locations={snapshot.locations} roles={demoRoles} configurations={locationConfigurations} onChange={(id,config)=>setLocationConfigurations(current=>({...current,[id]:config}))} onNotice={setNotice} /> : active === "Organization settings" && roleId === "organization" && snapshot ? <OrganizationSettingsWorkspace settings={organizationSettings} locations={snapshot.locations} onChange={setOrganizationSettings} onLocationChange={location=>setSnapshot(current=>current?{...current,locations:current.locations.map(item=>item.id===location.id?location:item)}:current)} onNotice={setNotice} /> : active === "Organization" && roleId === "organization" ? <OrganizationSettingsWorkspace settings={organizationSettings} locations={snapshot.locations} onChange={setOrganizationSettings} onLocationChange={location=>setSnapshot(current=>current?{...current,locations:current.locations.map(item=>item.id===location.id?location:item)}:current)} onNotice={setNotice} /> : active === "Settings" && roleId === "organization" ? <OrganizationSettingsWorkspace settings={organizationSettings} locations={snapshot.locations} onChange={setOrganizationSettings} onLocationChange={location=>setSnapshot(current=>current?{...current,locations:current.locations.map(item=>item.id===location.id?location:item)}:current)} onNotice={setNotice} /> : active === "Legal entities & portfolio" && roleId === "organization" ? <EntityPortfolioWorkspace onNotice={setNotice} /> : active === "Property hierarchy" && roleId === "organization" ? <PropertyHierarchyWorkspace onNotice={setNotice} /> : active === "Availability & resources" && roleId === "organization" ? <ResourceAvailabilityWorkspace bookings={bookings} blocks={blocks} onBlocksChange={setBlocks} onNotice={setNotice} /> : active === "Pricing & policies" && roleId === "organization" ? <PricingRulesWorkspace rules={pricingRules} onChange={setPricingRules} onNotice={setNotice} /> : isPropertyLifecycleRoute(roleId, active) ? <PropertyLifecycleWorkspace active={active} role={role.label} onNotice={setNotice} /> : isReceptionSecurityRoute(roleId, active) ? <ReceptionSecurityWorkspace active={active} onNotice={setNotice} /> : isOwnerResidentPortalRoute(roleId, active) ? <OwnerResidentPortalWorkspace role={roleId as "owner" | "resident"} active={active} onNotice={setNotice} />: isVendorPortalRoute(roleId, active) ? <VendorTechnicianWorkspace active={active} onNotice={setNotice} /> : isOverview ? <div className="overview-content">
            <section className="metric-grid role-metric-grid">{role.metrics.map((metric, index) => <article className={index === 0 ? "metric-card featured" : "metric-card"} key={metric.label}><div className="metric-top"><span>{metric.label}</span><span className="metric-icon">{["↗","⌖","▦","⌁"][index]}</span></div><strong>{metric.value}</strong><div className="metric-foot"><span className={metric.tone === "attention" ? "attention" : metric.tone === "positive" ? "positive" : "neutral"}>{metric.detail}</span></div></article>)}</section>
            <section className="role-overview-grid">
              <article className="panel role-tasks"><div className="panel-heading"><div><span className="section-kicker">YOUR WORK QUEUE</span><h2>{roleId === "member" || roleId === "resident" ? "Your next steps" : "Priority items"}</h2></div><span className="task-count">{role.tasks.length} items</span></div>{role.tasks.map((task, index) => <div className="role-task" key={task.title}><span className={task.status.toLowerCase().includes("due") || task.status.toLowerCase().includes("action") ? "task-index task-warn" : "task-index"}>0{index + 1}</span><div><b>{task.title}</b><small>{task.detail}</small></div><span className="task-status">{task.status}</span></div>)}</article>
              <article className="panel role-context"><span className="section-kicker">{roleId === "organization" ? "YOUR PORTFOLIO" : "WORKSPACE CONTEXT"}</span><h2>{roleId === "organization" ? "Two locations. One view." : role.subtitle}</h2><p>{roleId === "organization" ? "The coworking demo is configured with six seats and one meeting room at each location. Location 02 includes additional rentable space." : role.description}</p>{roleId === "organization" || roleId === "property" ? snapshot.locations.map(location => <div className="context-location" key={location.id}><span className="context-dot"/><div><b>{location.name.replace("Corporate Sharing · ","")}</b><small>{location.occupiedSeats} of 6 seats in use · {location.rooms} meeting room</small></div><span>{location.status}</span></div>) : <div className="context-callout"><span>✳</span><div><b>Role-aware demo workspace</b><small>Navigation and overview metrics are tailored to this stakeholder. Data is illustrative and local to this prototype.</small></div></div>}</article>
            </section>
          </div> : isCommercialTenantPortalRoute(roleId, active) ? <CommercialTenantPortalWorkspace active={active} onNotice={setNotice} /> : isMemberPortalRoute(roleId, active) ? <MemberPortalWorkspace active={active} snapshot={snapshot} bookings={bookings} onBookingsChange={setBookings} onNotice={setNotice} /> : active === "Reports" ? <ReportsWorkspace onNotice={setNotice} /> : active === "Quotations" ? <ProcurementWorkspace onNotice={setNotice} onJournal={postLedgerJournal} /> : active === "Bookings" ? <BookingWorkspace snapshot={snapshot} bookings={bookings} blocks={blocks} pricing={pricingRules} onBookingsChange={setBookings} onNotice={setNotice} /> : active === "Calendar" ? <CoworkingAdmin bookings={bookings} blocks={blocks} onBlocksChange={setBlocks} initialTab="availability" onNotice={setNotice} /> : active === "Memberships" ? <CoworkingAdmin bookings={bookings} blocks={blocks} onBlocksChange={setBlocks} initialTab="memberships" onNotice={setNotice} /> : ["Properties & units","My properties","Occupancy","Buildings & units","Locations & resources"].includes(active) ? <PropertyWorkspace onNotice={setNotice} /> : active === "Service requests" ? (roleId === "property" ? <MaintenanceWorkspace onNotice={setNotice} /> : <CommunicationsWorkspace initialTab="Service requests" onNotice={setNotice} />) : ["Maintenance","Assets","Inspections","Assigned jobs","SLA calendar","Work history"].includes(active) ? <MaintenanceWorkspace onNotice={setNotice} /> : ["Check-ins","Visitors","Access log","Deliveries","Site access"].includes(active) ? <VisitorWorkspace onNotice={setNotice} /> : ["Announcements","Help requests"].includes(active) ? <CommunicationsWorkspace initialTab={active === "Announcements" ? "Announcements" : "Service requests"} onNotice={setNotice} /> : ["Documents","Document centre","Agreements","Compliance documents","Lease & documents"].includes(active) ? <DocumentsWorkspace onNotice={setNotice} /> : ["Procurement","Vendors","Purchase requests","Purchase orders","Inventory","Stock movements"].includes(active) ? <ProcurementWorkspace onNotice={setNotice} onJournal={postLedgerJournal} /> : ["Amenity reservations","Move management","Community events"].includes(active) ? <CommunityWorkspace initialTab={active === "Amenity reservations" ? "Amenities" : active === "Move management" ? "Move management" : "Community events"} onNotice={setNotice} /> : ["People & access","My unit","Membership","Site access","Organizations"].includes(active) ? <PeopleWorkspace onNotice={setNotice} /> : ["Property finance","Charges & dues","Deposits","Owner statements","CAM & budgets","Rent & charges","CAM & service charges"].includes(active) ? <PropertyFinanceWorkspace onNotice={setNotice} onJournal={postLedgerJournal} entries={journalEntries} /> : (roleId === "finance" || ["Finance","Collections","Receivables","Payables","Journal entries","Accounts & ledgers","Reconciliation","Income statements","Payments & dues","Invoices"].includes(active)) ? <FinanceWorkspace onNotice={setNotice} onJournal={postLedgerJournal} ledgerEntries={journalEntries} /> : active === "Module settings" ? <ModuleConfigurationWorkspace enabledModuleIds={enabledModuleIds} onChange={setEnabledModuleIds} onNotice={setNotice} /> : active === "Role access" ? <RoleModuleAccessWorkspace roles={demoRoles} assignments={roleModuleAssignments} onChange={(id,ids)=>setRoleModuleAssignments(current=>({...current,[id]:ids}))} onNotice={setNotice} /> : active === "Location configuration" && snapshot ? <LocationConfigurationWorkspace locations={snapshot.locations} roles={demoRoles} configurations={locationConfigurations} onChange={(id,config)=>setLocationConfigurations(current=>({...current,[id]:config}))} onNotice={setNotice} /> : active === "Organization settings" && snapshot ? <OrganizationSettingsWorkspace settings={organizationSettings} locations={snapshot.locations} onChange={setOrganizationSettings} onLocationChange={location=>setSnapshot(current=>current?{...current,locations:current.locations.map(item=>item.id===location.id?location:item)}:current)} onNotice={setNotice} /> : active === "Legal entities & portfolio" ? <EntityPortfolioWorkspace onNotice={setNotice} /> : active === "Property hierarchy" ? <PropertyHierarchyWorkspace onNotice={setNotice} /> : active === "Availability & resources" ? <ResourceAvailabilityWorkspace bookings={bookings} blocks={blocks} onBlocksChange={setBlocks} onNotice={setNotice} /> : active === "Pricing & policies" ? <PricingRulesWorkspace rules={pricingRules} onChange={setPricingRules} onNotice={setNotice} /> : active === "Payments & invoicing" ? <PaymentsWorkspace bookings={bookings} records={invoicePayments} onChange={setInvoicePayments} gstRate={pricingRules.gstRate} gstEnabled={pricingRules.gstEnabled} onJournal={postLedgerJournal} onNotice={setNotice} /> : active === "Accounting & ledgers" ? <AccountingLedgerWorkspace entries={journalEntries} closedPeriods={closedAccountingPeriods} onClosePeriod={(period:string)=>{const currentPeriod=new Date().toISOString().slice(0,7);if(!isAccountingPeriod(period)){setNotice("Choose a valid accounting month before closing.");return;}if(period>currentPeriod){setNotice("A future accounting period cannot be closed.");return;}if(!periodIsBalanced(journalEntries,period)){setNotice("Period close blocked: the selected period ledger is out of balance.");return;}if(!closedAccountingPeriods.includes(period)){setClosedAccountingPeriods(current=>[...current,period]);setNotice("Accounting period "+period+" closed in this demo session.");}}} onReopenPeriod={period=>{setClosedAccountingPeriods(current=>current.filter(x=>x!==period));setNotice("Accounting period "+period+" reopened in this demo session.");}} /> : <OperationalWorkspace key={roleId + ":" + active} active={active} role={role.label} onNotice={setNotice} />}
          <footer className="page-footer"><span>Corporate Sharing <b>·</b> Workspace operations, in harmony.</span><span>Illustrative demo data · No live transactions</span></footer>
        </div>}
      </div>
    </main>
  </div>;
}
