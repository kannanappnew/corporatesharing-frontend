import { useMemo, useState } from "react";

type Tenant = { id: string; name: string; industry: string; properties: number; plan: string; status: "Active" | "Trial" | "Suspended"; renewal: string };
type Ticket = { id: string; tenant: string; subject: string; priority: "Normal" | "High"; status: "Open" | "In progress" | "Resolved"; assignee?: string };

const initialTenants: Tenant[] = [
  { id: "ORG-1001", name: "Corporate Sharing Operations", industry: "Coworking", properties: 2, plan: "Enterprise", status: "Active", renewal: "31 Jan 2027" },
  { id: "ORG-1002", name: "Lakeview Communities", industry: "Residential", properties: 8, plan: "Growth", status: "Trial", renewal: "14 Jan 2027" },
  { id: "ORG-1003", name: "Northstar Business Parks", industry: "Commercial", properties: 4, plan: "Professional", status: "Active", renewal: "01 Feb 2027" },
  { id: "ORG-1004", name: "Meridian Retail Group", industry: "Mall & retail", properties: 3, plan: "Growth", status: "Suspended", renewal: "Past due" }
];
const initialTickets: Ticket[] = [
  { id: "SUP-2081", tenant: "Lakeview Communities", subject: "Tenant onboarding assistance", priority: "High", status: "Open" },
  { id: "SUP-2082", tenant: "Northstar Business Parks", subject: "Invoice export clarification", priority: "Normal", status: "In progress" },
  { id: "SUP-2083", tenant: "Meridian Retail Group", subject: "Subscription payment review", priority: "High", status: "Open" }
];
export default function PlatformAdminWorkspace({ active, onNotice }: { active: string; onNotice: (message: string) => void }) {
  const [tenants, setTenants] = useState(initialTenants);
  const [tickets, setTickets] = useState(initialTickets);
  const [query, setQuery] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("All plans");
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newIndustry, setNewIndustry] = useState("Commercial");
  const [newPlan, setNewPlan] = useState("Growth");
  const filtered = useMemo(() => tenants.filter(tenant => (tenant.name + tenant.id + tenant.industry).toLowerCase().includes(query.toLowerCase()) && (selectedPlan === "All plans" || tenant.plan === selectedPlan)), [tenants, query, selectedPlan]);
  const setTenantStatus = (id: string, status: Tenant["status"]) => {
    setTenants(current => current.map(tenant => tenant.id === id ? { ...tenant, status } : tenant));
    onNotice("Demo organization " + id + " marked " + status.toLowerCase() + ". No external tenant account was changed.");
  };
  const createTenant = () => { const name = newName.trim(); if (!name) { onNotice("Enter an organization name before creating the tenant."); return; } const id = "ORG-" + String(1001 + tenants.length).padStart(4, "0"); if (tenants.some(item => item.name.toLowerCase() === name.toLowerCase())) { onNotice("An organization with this name already exists in the demo list."); return; } setTenants(current => [{ id, name, industry: newIndustry, properties: 1, plan: newPlan, status: "Trial", renewal: "14 Jan 2027" }, ...current]); setNewName(""); setCreateOpen(false); onNotice("Trial organization " + name + " created in this local demo. Tenant provisioning and invitations are not live."); };
  const assignTicket = (id: string) => { setTickets(current => current.map(ticket => ticket.id === id ? { ...ticket, status: "In progress", assignee: "Current platform admin" } : ticket)); onNotice("Support ticket " + id + " assigned to the current demo platform administrator."); };
  const changePlan = (id: string, plan: string) => { setTenants(current => current.map(tenant => tenant.id === id ? { ...tenant, plan } : tenant)); onNotice("Subscription plan updated to " + plan + " in the local demo. Billing and entitlements are not changed."); };
  const resolveTicket = (id: string) => {
    setTickets(current => current.map(ticket => ticket.id === id ? { ...ticket, status: "Resolved" } : ticket));
    onNotice("Support ticket " + id + " resolved in this local demo.");
  };
  return <div className="payments-workspace">
    <section className="metric-grid">
      {[["ACTIVE ORGANIZATIONS", String(tenants.filter(x => x.status === "Active").length), "Across demo industries"], ["TRIAL WORKSPACES", String(tenants.filter(x => x.status === "Trial").length), "Onboarding pipeline"], ["MANAGED PROPERTIES", String(tenants.reduce((sum, x) => sum + x.properties, 0)), "Illustrative tenant total"], ["OPEN SUPPORT CASES", String(tickets.filter(x => x.status !== "Resolved").length), "Local demo queue"]].map(([label, value, detail]) => <article className="metric-card" key={label}><div className="metric-top"><span>{label}</span></div><strong>{value}</strong><div className="metric-foot"><span>{detail}</span></div></article>)}
    </section>
    <section className="panel payment-panel">
      <div className="panel-heading"><div><span className="section-kicker">SAAS CONTROL PLANE · DEMO DATA</span><h2>{active}</h2><p>Platform administration examples. Changes are local to this browser session.</p></div></div>
      {active === "Organizations" && <>
        <div className="payment-reconcile-form"><label>SEARCH ORGANIZATIONS<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, ID or industry"/></label><label>SUBSCRIPTION PLAN<select value={selectedPlan} onChange={event => setSelectedPlan(event.target.value)}><option>All plans</option><option>Enterprise</option><option>Growth</option><option>Professional</option></select></label></div>
        <div className="modal-actions"><button className="primary-button" onClick={() => setCreateOpen(true)}>＋ Create organization</button></div>
        <div className="table-wrap"><table><thead><tr><th>ORGANIZATION</th><th>INDUSTRY</th><th>PROPERTIES</th><th>PLAN</th><th>STATUS</th><th>RENEWAL</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(tenant => <tr key={tenant.id}><td><b>{tenant.name}</b><small>{tenant.id}</small></td><td>{tenant.industry}</td><td>{tenant.properties}</td><td>{tenant.plan}</td><td><span className={"booking-status " + tenant.status.toLowerCase()}>{tenant.status}</span></td><td>{tenant.renewal}</td><td><div className="payment-actions"><button onClick={() => setTenantStatus(tenant.id, tenant.status === "Suspended" ? "Active" : "Suspended")}>{tenant.status === "Suspended" ? "Reactivate" : "Suspend"}</button><button onClick={() => onNotice("Organization detail preview for " + tenant.id + ".")}>View</button></div></td></tr>)}</tbody></table></div>
      </>}
      {active === "Subscriptions" && <div className="table-wrap"><table><thead><tr><th>ORGANIZATION</th><th>PLAN</th><th>STATUS</th><th>NEXT RENEWAL</th><th>MANAGE</th></tr></thead><tbody>{tenants.map(tenant => <tr key={tenant.id}><td>{tenant.name}</td><td>{tenant.plan}</td><td>{tenant.status}</td><td>{tenant.renewal}</td><td><select aria-label={"Change plan for " + tenant.name} value={tenant.plan} onChange={event => changePlan(tenant.id,event.target.value)}><option>Starter</option><option>Growth</option><option>Professional</option><option>Enterprise</option></select></td></tr>)}</tbody></table></div>}
      {active === "Platform usage" && <div className="metric-grid">{[["MONTHLY ACTIVE USERS","2,840"],["API REQUESTS","1.28M"],["STORAGE USED","684 GB"],["AUTOMATIONS","18,420"]].map(([label,value])=><article className="metric-card" key={label}><div className="metric-top"><span>{label}</span></div><strong>{value}</strong><div className="metric-foot"><span>Illustrative January usage</span></div></article>)}</div>}
      {active === "Support queue" && <div className="table-wrap"><table><thead><tr><th>CASE</th><th>ORGANIZATION</th><th>SUBJECT</th><th>PRIORITY</th><th>ASSIGNEE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{tickets.map(ticket=><tr key={ticket.id}><td>{ticket.id}</td><td>{ticket.tenant}</td><td>{ticket.subject}</td><td>{ticket.priority}</td><td>{ticket.assignee??"Unassigned"}</td><td>{ticket.status}</td><td><div className="payment-actions"><button disabled={ticket.status!=="Open"} onClick={()=>assignTicket(ticket.id)}>Assign to me</button><button disabled={ticket.status==="Resolved"} onClick={()=>resolveTicket(ticket.id)}>Resolve</button></div></td></tr>)}</tbody></table></div>}
      {active === "Integrations" && <div className="table-wrap"><table><thead><tr><th>CONNECTOR</th><th>SCOPE</th><th>STATUS</th><th>CONFIGURATION</th></tr></thead><tbody>{[["Payment gateway","Collections and refunds","Not connected"],["Email delivery","Transactional messages","Demo only"],["WhatsApp Business","Customer notifications","Not connected"],["Access control","Doors and visitor access","Not connected"],["Accounting export","Financial reporting","Preview"]].map(row=><tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td><button onClick={()=>onNotice(row[0]+" integration configuration is a UI preview; no credentials or connection are stored.")}>Configure</button></td></tr>)}</tbody></table></div>}
      {active === "Audit log" && <div className="table-wrap"><table><thead><tr><th>TIME</th><th>ACTOR</th><th>EVENT</th><th>RESOURCE</th><th>RESULT</th></tr></thead><tbody>{[["10:42","Platform admin","Organization viewed","ORG-1001","Success"],["10:18","Billing service","Renewal reminder queued","ORG-1003","Demo"],["09:56","Support admin","Case assigned","SUP-2082","Success"],["Yesterday","Platform admin","Plan catalogue opened","Growth","Success"]].map(row=><tr key={row.join("-")}>{row.map(value=><td key={value}>{value}</td>)}</tr>)}</tbody></table><p className="booking-form-note">Illustrative audit entries only. This UI does not record security-grade or tamper-evident audit events.</p></div>}
      {active === "Plans & billing" && <div className="metric-grid">{[["STARTER","₹2,499 / month","Single property · Core operations"],["GROWTH","₹7,999 / month","Multi-property · Finance and facilities"],["ENTERPRISE","Custom","Portfolio controls · Advanced governance"]].map(([name,price,detail])=><article className="panel" key={name}><span className="section-kicker">SUBSCRIPTION PLAN</span><h2>{name}</h2><strong>{price}</strong><p>{detail}</p><button onClick={()=>onNotice(name+" plan editor opened in demo preview.")}>Edit plan</button></article>)}</div>}
      {active === "Platform settings" && <div className="form-two-col"><label>PLATFORM NAME<input defaultValue="Corporate Sharing"/></label><label>DEFAULT CURRENCY<select defaultValue="INR"><option>INR</option><option>USD</option><option>AED</option></select></label><label>DEFAULT TIME ZONE<select defaultValue="Asia/Kolkata"><option>Asia/Kolkata</option><option>Asia/Dubai</option><option>UTC</option></select></label><label>DEFAULT GST MODE<select defaultValue="Configurable"><option>Configurable</option><option>Disabled</option></select></label><button className="primary-button" onClick={()=>onNotice("Platform settings saved in this local demo session.")}>Save settings</button></div>}
undefined
