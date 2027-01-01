import { useMemo, useState } from "react";

type Props = { active: string; onNotice: (message: string) => void };
type Visitor = { id: string; name: string; host: string; purpose: string; status: "Expected" | "Checked in" | "Checked out"; time: string };
type Delivery = { id: string; carrier: string; recipient: string; location: string; status: "Awaiting collection" | "Collected"; time: string };
type HelpRequest = { id: string; subject: string; location: string; priority: "Normal" | "Urgent"; status: "Open" | "In progress" | "Resolved" };

const initialVisitors: Visitor[] = [
  { id: "VIS-2041", name: "Jordan Lee", host: "Northstar Studio", purpose: "Meeting", status: "Expected", time: "10:30 AM" },
  { id: "VIS-2040", name: "Priya Nair", host: "Reception", purpose: "Supplier visit", status: "Checked in", time: "09:45 AM" },
  { id: "VIS-2039", name: "Sam Wilson", host: "Suite 204", purpose: "Personal guest", status: "Checked out", time: "09:10 AM" },
];
const initialDeliveries: Delivery[] = [
  { id: "DLV-1082", carrier: "BlueDart", recipient: "Suite 204", location: "Downtown · Reception", status: "Awaiting collection", time: "09:20 AM" },
  { id: "DLV-1081", carrier: "India Post", recipient: "Northstar Studio", location: "Riverside · Front desk", status: "Collected", time: "Yesterday" },
];
const initialRequests: HelpRequest[] = [
  { id: "HD-031", subject: "Meeting room access assistance", location: "Riverside · Room A", priority: "Urgent", status: "Open" },
  { id: "HD-030", subject: "Visitor parking guidance", location: "Downtown · Lobby", priority: "Normal", status: "In progress" },
];

export default function ReceptionSecurityWorkspace({ active, onNotice }: Props) {
  const [visitors, setVisitors] = useState(initialVisitors);
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const [requests, setRequests] = useState(initialRequests);
  const [visitorName, setVisitorName] = useState("");
  const [visitorHost, setVisitorHost] = useState("");
  const [visitorPurpose, setVisitorPurpose] = useState("Meeting");
  const [visitorQuery, setVisitorQuery] = useState("");
  const [deliveryRecipient, setDeliveryRecipient] = useState("");
  const [deliveryCarrier, setDeliveryCarrier] = useState("");
  const [helpSubject, setHelpSubject] = useState("");
  const [helpLocation, setHelpLocation] = useState("");
  const [helpPriority, setHelpPriority] = useState<"Normal" | "Urgent">("Normal");
  const [accessFilter, setAccessFilter] = useState("All");
  const filteredVisitors = useMemo(() => visitors.filter(visitor => [visitor.name, visitor.host, visitor.id, visitor.purpose].join(" ").toLowerCase().includes(visitorQuery.toLowerCase())), [visitors, visitorQuery]);
  const checkedIn = visitors.filter(visitor => visitor.status === "Checked in").length;
  const expected = visitors.filter(visitor => visitor.status === "Expected").length;

  const registerVisitor = () => {
    if (!visitorName.trim() || !visitorHost.trim()) { onNotice("Enter the visitor name and host before registering."); return; }
    setVisitors(current => [{ id: "VIS-" + (2042 + current.length), name: visitorName.trim(), host: visitorHost.trim(), purpose: visitorPurpose, status: "Expected", time: "Just now" }, ...current]);
    setVisitorName(""); setVisitorHost("");
    onNotice("Visitor entry added to the local demo register. No access credential or notification was issued.");
  };
  const registerDelivery = () => {
    if (!deliveryRecipient.trim() || !deliveryCarrier.trim()) { onNotice("Enter the carrier and recipient before recording the delivery."); return; }
    setDeliveries(current => [{ id: "DLV-" + (1083 + current.length), carrier: deliveryCarrier.trim(), recipient: deliveryRecipient.trim(), location: "Reception · Demo desk", status: "Awaiting collection", time: "Just now" }, ...current]);
    setDeliveryCarrier(""); setDeliveryRecipient("");
    onNotice("Delivery recorded locally. The recipient has not been notified.");
  };
  const createHelp = () => {
    if (!helpSubject.trim() || !helpLocation.trim()) { onNotice("Enter the request and location before creating a help ticket."); return; }
    setRequests(current => [{ id: "HD-" + (32 + current.length), subject: helpSubject.trim(), location: helpLocation.trim(), priority: helpPriority, status: "Open" }, ...current]);
    setHelpSubject(""); setHelpLocation("");
    onNotice("Help request created in this local demo.");
  };

  return <section className="reception-workspace">
    <div className="portal-intro"><span className="section-kicker">FRONT DESK & SECURITY · DEMO DATA</span><h2>{active === "Overview" ? "Front desk operations" : active}</h2><p>Coordinate visitor arrivals, site access records, deliveries and assistance requests from one reception workspace.</p></div>
    <div className="metric-grid">
      <article className="metric-card featured"><div className="metric-top">VISITORS ON SITE</div><strong>{checkedIn}</strong><div className="metric-foot">Current demo register</div></article>
      <article className="metric-card"><div className="metric-top">EXPECTED ARRIVALS</div><strong>{expected}</strong><div className="metric-foot">Awaiting check-in</div></article>
      <article className="metric-card"><div className="metric-top">DELIVERIES TO COLLECT</div><strong>{deliveries.filter(item => item.status === "Awaiting collection").length}</strong><div className="metric-foot">At reception desks</div></article>
      <article className="metric-card"><div className="metric-top">OPEN HELP REQUESTS</div><strong>{requests.filter(item => item.status !== "Resolved").length}</strong><div className="metric-foot">Reception assistance queue</div></article>
    </div>
    {(active === "Overview" || active === "Check-ins" || active === "Visitors" || active === "Access log") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">{active === "Access log" ? "VISITOR ACCESS HISTORY" : "VISITOR REGISTER"}</span><h2>{active === "Access log" ? "Access log" : "Expected and current visitors"}</h2></div><span className="task-count">{filteredVisitors.length} records</span></div><div className="portal-form-grid"><label>Search visitor<input value={visitorQuery} onChange={event => setVisitorQuery(event.target.value)} placeholder="Name, host or visitor ID" /></label><label>Access state<select value={accessFilter} onChange={event => setAccessFilter(event.target.value)}><option>All</option><option>Expected</option><option>Checked in</option><option>Checked out</option></select></label></div><div className="table-wrap"><table><thead><tr><th>VISITOR</th><th>HOST / PURPOSE</th><th>STATUS</th><th>ARRIVAL</th><th>ACTION</th></tr></thead><tbody>{filteredVisitors.filter(visitor => accessFilter === "All" || visitor.status === accessFilter).map(visitor => <tr key={visitor.id}><td><b>{visitor.name}</b><small>{visitor.id}</small></td><td><b>{visitor.host}</b><small>{visitor.purpose}</small></td><td><span className={"booking-status " + (visitor.status === "Expected" ? "awaiting-payment" : visitor.status === "Checked out" ? "checked-in" : "")}>{visitor.status}</span></td><td>{visitor.time}</td><td>{visitor.status === "Expected" ? <button className="text-button" onClick={() => { setVisitors(current => current.map(item => item.id === visitor.id ? { ...item, status: "Checked in" } : item)); onNotice("Visitor check-in recorded locally. Door access hardware was not triggered."); }}>Check in</button> : visitor.status === "Checked in" ? <button className="text-button" onClick={() => { setVisitors(current => current.map(item => item.id === visitor.id ? { ...item, status: "Checked out" } : item)); onNotice("Visitor check-out recorded locally."); }}>Check out</button> : <span className="task-status">Closed</span>}</td></tr>)}</tbody></table></div>{filteredVisitors.length === 0 && <div className="notification-empty">No matching visitor records.</div>}</section>}
    {(active === "Overview" || active === "Visitors") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">FRONT DESK</span><h2>Register an expected visitor</h2></div></div><div className="portal-form-grid"><label>Visitor name<input value={visitorName} onChange={event => setVisitorName(event.target.value)} placeholder="Full name" /></label><label>Host / company<input value={visitorHost} onChange={event => setVisitorHost(event.target.value)} placeholder="Host or tenant" /></label><label>Visit purpose<select value={visitorPurpose} onChange={event => setVisitorPurpose(event.target.value)}><option>Meeting</option><option>Personal guest</option><option>Supplier visit</option><option>Delivery</option><option>Maintenance</option></select></label></div><button className="primary-button" onClick={registerVisitor}>Add visitor ↗</button><p className="booking-form-note">This adds a local register entry only. Identity verification, host approval, QR passes and door access integrations are not connected.</p></section>}
    {(active === "Overview" || active === "Deliveries") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">PACKAGE HANDLING</span><h2>Delivery register</h2></div></div><div className="portal-form-grid"><label>Courier / carrier<input value={deliveryCarrier} onChange={event => setDeliveryCarrier(event.target.value)} placeholder="Carrier name" /></label><label>Recipient / suite<input value={deliveryRecipient} onChange={event => setDeliveryRecipient(event.target.value)} placeholder="Recipient or unit" /></label></div><button className="secondary-button" onClick={registerDelivery}>Record delivery</button><div className="portal-list">{deliveries.map(delivery => <div className="portal-list-row" key={delivery.id}><div><b>{delivery.carrier} · {delivery.recipient}</b><small>{delivery.id} · {delivery.location} · {delivery.time}</small></div><span className={"booking-status " + (delivery.status === "Collected" ? "" : "awaiting-payment")}>{delivery.status}</span>{delivery.status === "Awaiting collection" && <button className="text-button" onClick={() => { setDeliveries(current => current.map(item => item.id === delivery.id ? { ...item, status: "Collected" } : item)); onNotice("Delivery collection marked in this local demo."); }}>Mark collected</button>}</div>)}</div></section>}
    {(active === "Overview" || active === "Help requests") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">RECEPTION ASSISTANCE</span><h2>Help requests</h2></div></div><div className="portal-form-grid"><label>Request details<input value={helpSubject} onChange={event => setHelpSubject(event.target.value)} placeholder="What assistance is needed?" /></label><label>Location<input value={helpLocation} onChange={event => setHelpLocation(event.target.value)} placeholder="Building, floor or room" /></label><label>Priority<select value={helpPriority} onChange={event => setHelpPriority(event.target.value as "Normal" | "Urgent")}><option>Normal</option><option>Urgent</option></select></label></div><button className="secondary-button" onClick={createHelp}>Create help request</button><div className="portal-list">{requests.map(request => <div className="portal-list-row" key={request.id}><div><b>{request.subject}</b><small>{request.id} · {request.location} · {request.priority} priority</small></div><select aria-label={"Status for " + request.id} value={request.status} onChange={event => setRequests(current => current.map(item => item.id === request.id ? { ...item, status: event.target.value as HelpRequest["status"] } : item))}><option>Open</option><option>In progress</option><option>Resolved</option></select></div>)}</div></section>}
  </section>;
}
