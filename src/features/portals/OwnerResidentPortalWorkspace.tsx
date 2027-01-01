import { useMemo, useState } from "react";

type Props = { role: "owner" | "resident"; active: string; onNotice: (message: string) => void };

const ownerProperties = [
  { id: "P-01", name: "Lakeview Residences", units: 48, occupied: 44, income: "₹1,12,000", maintenance: "Lift service approval" },
  { id: "P-02", name: "Riverside Commercial", units: 16, occupied: 14, income: "₹70,000", maintenance: "Common-area lighting" },
  { id: "P-03", name: "Garden Court", units: 24, occupied: 22, income: "₹0", maintenance: "Water pump inspection" },
];

const initialResidentRequests = [
  { id: "SR-2041", title: "Kitchen sink leakage", category: "Plumbing", status: "In progress", date: "Today" },
  { id: "SR-2035", title: "Corridor light replacement", category: "Electrical", status: "Awaiting review", date: "Yesterday" },
];

export default function OwnerResidentPortalWorkspace({ role, active, onNotice }: Props) {
  const isOwner = role === "owner";
  const [requests, setRequests] = useState(initialResidentRequests);
  const [requestTitle, setRequestTitle] = useState("");
  const [requestCategory, setRequestCategory] = useState("General");
  const [visitorName, setVisitorName] = useState("");
  const [visitorDate, setVisitorDate] = useState("");
  const [amenity, setAmenity] = useState("Community hall");
  const [moveTasks, setMoveTasks] = useState([false, true, false, false]);
  const [maintenanceDecisions, setMaintenanceDecisions] = useState<Record<string, string>>({});
  const totalUnits = useMemo(() => ownerProperties.reduce((sum, property) => sum + property.units, 0), []);
  const occupiedUnits = useMemo(() => ownerProperties.reduce((sum, property) => sum + property.occupied, 0), []);

  const submitRequest = () => {
    const title = requestTitle.trim();
    if (!title) { onNotice("Enter a short description before submitting the service request."); return; }
    setRequests(current => [{ id: "SR-" + (2042 + current.length), title, category: requestCategory, status: "Submitted", date: "Just now" }, ...current]);
    setRequestTitle("");
    onNotice("Service request saved in this local demo. No work order has been dispatched.");
  };

  if (isOwner) {
    return <section className="portal-workspace">
      <div className="portal-intro"><span className="section-kicker">PROPERTY OWNER PORTAL · DEMO DATA</span><h2>{active === "Overview" ? "Your portfolio at a glance" : active}</h2><p>Review property performance, owner statements and approvals without entering the management workspace.</p></div>
      <div className="metric-grid">
        <article className="metric-card featured"><div className="metric-top">PORTFOLIO OCCUPANCY</div><strong>{Math.round(occupiedUnits / totalUnits * 100)}%</strong><div className="metric-foot">{occupiedUnits} of {totalUnits} units occupied</div></article>
        <article className="metric-card"><div className="metric-top">MONTHLY RENT ROLL</div><strong>₹1.82L</strong><div className="metric-foot">Illustrative gross rent</div></article>
        <article className="metric-card"><div className="metric-top">PENDING APPROVALS</div><strong>{Object.values(maintenanceDecisions).filter(x => x === "Approved").length + 1}</strong><div className="metric-foot">Owner action required</div></article>
        <article className="metric-card"><div className="metric-top">PROPERTIES</div><strong>03</strong><div className="metric-foot">Across your portfolio</div></article>
      </div>
      {(active === "Overview" || active === "My properties" || active === "Occupancy") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">PROPERTY PERFORMANCE</span><h2>Portfolio properties</h2></div></div><div className="table-wrap"><table><thead><tr><th>PROPERTY</th><th>OCCUPANCY</th><th>MONTHLY INCOME</th><th>STATUS</th></tr></thead><tbody>{ownerProperties.map(property => <tr key={property.id}><td><b>{property.name}</b><small>{property.id} · {property.units} units</small></td><td>{property.occupied}/{property.units} units</td><td className="amount">{property.income}</td><td><span className="booking-status">Managed</span></td></tr>)}</tbody></table></div></section>}
      {(active === "Overview" || active === "Income statements") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">OWNER FINANCIALS</span><h2>Statement summary · January 2027</h2></div><button className="secondary-button" onClick={() => onNotice("A sample statement export is not connected yet. Live owner statements require verified finance data.")}>Export statement</button></div><div className="portal-finance-grid"><div><small>Gross rent received</small><b>₹1,82,000</b></div><div><small>Operating expenses</small><b>₹34,500</b></div><div><small>Management fees</small><b>₹9,100</b></div><div><small>Net owner proceeds</small><b>₹1,38,400</b></div></div><p className="booking-form-note">Illustrative figures only. This is not a bank statement or proof of payment.</p></section>}
      {(active === "Overview" || active === "Maintenance") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">OWNER APPROVALS</span><h2>Maintenance decisions</h2></div></div>{ownerProperties.map(property => <div className="portal-list-row" key={property.id}><div><b>{property.maintenance}</b><small>{property.name} · Estimate subject to manager confirmation</small></div><span className="task-status">{maintenanceDecisions[property.id] ?? "Pending"}</span><div className="portal-actions"><button className="secondary-button" onClick={() => { setMaintenanceDecisions(current => ({ ...current, [property.id]: "Approved" })); onNotice("Approval recorded in this demo only. The property manager has not been notified."); }}>Approve</button><button className="secondary-button" onClick={() => { setMaintenanceDecisions(current => ({ ...current, [property.id]: "Needs review" })); onNotice("Review request recorded locally. No message was sent."); }}>Review</button></div></div>)}</section>}
    </section>;
  }

  return <section className="portal-workspace">
    <div className="portal-intro"><span className="section-kicker">RESIDENT PORTAL · DEMO DATA</span><h2>{active === "Overview" ? "Your home, made easier" : active}</h2><p>Manage your home, service requests, visitors and community facilities from one self-service space.</p></div>
    <div className="metric-grid">
      <article className="metric-card featured"><div className="metric-top">YOUR UNIT</div><strong>B-204</strong><div className="metric-foot">Lakeview Residences</div></article>
      <article className="metric-card"><div className="metric-top">NEXT DUE</div><strong>₹8,500</strong><div className="metric-foot">Due 05 January · Demo</div></article>
      <article className="metric-card"><div className="metric-top">OPEN REQUESTS</div><strong>{requests.length}</strong><div className="metric-foot">Service and maintenance</div></article>
      <article className="metric-card"><div className="metric-top">COMMUNITY</div><strong>03</strong><div className="metric-foot">New announcements</div></article>
    </div>
    {(active === "Overview" || active === "Payments & dues") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">ACCOUNT SUMMARY</span><h2>Charges and dues</h2></div><span className="booking-status awaiting-payment">Due soon</span></div><div className="portal-finance-grid"><div><small>Monthly maintenance</small><b>₹8,500</b></div><div><small>Previous balance</small><b>₹0</b></div><div><small>Due date</small><b>05 Jan 2027</b></div><div><small>Last receipt</small><b>₹8,500 · Dec</b></div></div><button className="secondary-button" onClick={() => onNotice("Payment gateway is not connected. No payment was initiated or recorded.")}>View payment options</button><p className="booking-form-note">Payment and receipt information is illustrative; no payment gateway is connected.</p></section>}
    {(active === "Overview" || active === "Service requests") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">HOME SUPPORT</span><h2>Raise a service request</h2></div></div><div className="portal-form-grid"><label>Issue description<input value={requestTitle} onChange={event => setRequestTitle(event.target.value)} placeholder="e.g. Water leakage in kitchen" /></label><label>Category<select value={requestCategory} onChange={event => setRequestCategory(event.target.value)}><option>General</option><option>Plumbing</option><option>Electrical</option><option>Cleaning</option><option>Lift / common area</option></select></label></div><button className="primary-button" onClick={submitRequest}>Submit request ↗</button><div className="portal-list">{requests.map(request => <div className="portal-list-row" key={request.id}><div><b>{request.title}</b><small>{request.id} · {request.category} · {request.date}</small></div><span className="task-status">{request.status}</span></div>)}</div></section>}
    {(active === "Overview" || active === "Visitors") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">GUEST ACCESS</span><h2>Pre-register a visitor</h2></div></div><div className="portal-form-grid"><label>Visitor name<input value={visitorName} onChange={event => setVisitorName(event.target.value)} placeholder="Guest name" /></label><label>Expected visit date<input type="date" value={visitorDate} onChange={event => setVisitorDate(event.target.value)} /></label></div><button className="secondary-button" onClick={() => { if (!visitorName.trim() || !visitorDate) { onNotice("Enter the visitor name and expected date."); return; } onNotice("Visitor pre-registration saved locally. No QR pass or access permission has been issued."); setVisitorName(""); }}>Save visitor request</button></section>}
    {(active === "Overview" || active === "Amenity reservations") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">COMMUNITY FACILITIES</span><h2>Request an amenity slot</h2></div></div><div className="portal-form-grid"><label>Facility<select value={amenity} onChange={event => setAmenity(event.target.value)}><option>Community hall</option><option>Gymnasium</option><option>Guest suite</option><option>Children's play area</option></select></label><label>Preferred date<input type="date" onChange={event => setVisitorDate(event.target.value)} /></label></div><button className="secondary-button" onClick={() => onNotice(amenity + " reservation request saved locally. Availability has not been checked.")}>Request reservation</button></section>}
    {(active === "Overview" || active === "Move management") && <section className="panel portal-panel"><div className="panel-heading"><div><span className="section-kicker">MOVE CHECKLIST</span><h2 id="move-checklist-title">Move-in / move-out preparation</h2></div></div><div className="portal-checklist" role="group" aria-labelledby="move-checklist-title">{["Confirm move date with management","Review inventory and condition report","Arrange lift / loading access","Return keys and access cards"].map((item, index) => <label className="portal-check" key={item}><input type="checkbox" checked={moveTasks[index]} onChange={event => setMoveTasks(current => current.map((value, i) => i === index ? event.target.checked : value))} />{item}</label>)}</div></section>}
  </section>;
}
