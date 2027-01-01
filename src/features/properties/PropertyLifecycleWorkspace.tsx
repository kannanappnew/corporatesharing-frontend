import { useMemo, useState } from "react";

type LifecycleItem = { id: string; property: string; unit: string; party: string; kind: "Move-in" | "Move-out" | "Renewal" | "Deposit" | "Inspection"; date: string; status: "Scheduled" | "In review" | "Awaiting owner" | "Completed"; detail: string };

const seed: LifecycleItem[] = [
  { id: "LC-2701", property: "Lakeview Residences", unit: "B-204", party: "Aarav Menon", kind: "Move-in", date: "08 Jan 2027", status: "Scheduled", detail: "Inventory and key handover" },
  { id: "LC-2702", property: "Riverside Commercial", unit: "Suite 204", party: "Northstar Studio", kind: "Renewal", date: "15 Jan 2027", status: "Awaiting owner", detail: "12-month lease extension · proposed rent ₹52,000" },
  { id: "LC-2703", property: "Lakeview Residences", unit: "A-108", party: "Mira Thomas", kind: "Deposit", date: "10 Jan 2027", status: "In review", detail: "Deposit return review · condition report required" },
  { id: "LC-2704", property: "Garden Court", unit: "C-302", party: "Property team", kind: "Inspection", date: "12 Jan 2027", status: "Scheduled", detail: "Quarterly condition and safety inspection" },
  { id: "LC-2705", property: "Riverside Commercial", unit: "Shop 03", party: "Kite & Co.", kind: "Move-out", date: "18 Jan 2027", status: "In review", detail: "Exit inspection and access-card return" },
];

const nextStatus: Record<LifecycleItem["status"], LifecycleItem["status"]> = { Scheduled: "In review", "In review": "Awaiting owner", "Awaiting owner": "Completed", Completed: "Scheduled" };

export default function PropertyLifecycleWorkspace({ active, role, onNotice }: { active: string; role: string; onNotice: (message: string) => void }) {
  const [items, setItems] = useState(seed);
  const [kind, setKind] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [decision, setDecision] = useState("Approved");
  const [inspectionNotes, setInspectionNotes] = useState<Record<string, string>>({});
  const [depositAmount, setDepositAmount] = useState("25000");
  const [newParty, setNewParty] = useState("");
  const [newUnit, setNewUnit] = useState("");
  const [newKind, setNewKind] = useState<LifecycleItem["kind"]>("Move-in");
  const [newDate, setNewDate] = useState("2027-01-15");
  const filtered = useMemo(() => items.filter(x => (kind === "All" || x.kind === kind) && (x.property + x.unit + x.party + x.id).toLowerCase().includes(query.toLowerCase())), [items, kind, query]);
  const counts = useMemo(() => ({ moves: items.filter(x => x.kind === "Move-in" || x.kind === "Move-out").length, renewals: items.filter(x => x.kind === "Renewal").length, deposits: items.filter(x => x.kind === "Deposit").length, inspections: items.filter(x => x.kind === "Inspection").length }), [items]);
  const updateStatus = (id: string) => { const current = items.find(x => x.id === id); if (!current) return; const status = nextStatus[current.status]; setItems(xs => xs.map(x => x.id === id ? { ...x, status } : x)); onNotice(id + " moved to " + status + " in this local demo."); };
  const create = () => { if (!newParty.trim() || !newUnit.trim()) { onNotice("Enter the resident or tenant name and unit before creating the lifecycle record."); return; } const item: LifecycleItem = { id: "LC-" + String(2706 + items.length), property: "Lakeview Residences", unit: newUnit.trim(), party: newParty.trim(), kind: newKind, date: new Date(newDate + "T12:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), status: "Scheduled", detail: "New lifecycle record · details pending" }; setItems(xs => [item, ...xs]); setNewParty(""); setNewUnit(""); onNotice(item.id + " added to this local demo session."); };
  const heading = active === "Move management" ? "Move-in & move-out coordination" : active === "Inspections" ? "Property inspections" : active === "Lease & documents" ? "Lease lifecycle & documents" : active === "Occupancy" ? "Occupancy lifecycle" : "Property lifecycle";
  return <section className="lifecycle-workspace">
    <div className="operational-heading"><div><span className="section-kicker">{role.toUpperCase()} · PROPERTY OPERATIONS</span><h2>{heading}</h2><p>Coordinate tenancy transitions, lease milestones, deposits and property condition reviews in one register.</p></div></div>
    <div className="operational-metrics"><article><span>MOVE EVENTS</span><b>{counts.moves}</b></article><article><span>LEASE RENEWALS</span><b>{counts.renewals}</b></article><article><span>DEPOSIT REVIEWS</span><b>{counts.deposits}</b></article><article><span>INSPECTIONS</span><b>{counts.inspections}</b></article></div>
    <div className="lifecycle-grid">
      <section className="panel lifecycle-panel"><div className="panel-heading"><div><span className="section-kicker">LIFECYCLE REGISTER</span><h2>Upcoming and active records</h2></div></div><div className="operational-filters"><input aria-label="Search lifecycle records" placeholder="Search property, unit or person…" value={query} onChange={e => setQuery(e.target.value)} /><select aria-label="Filter lifecycle type" value={kind} onChange={e => setKind(e.target.value)}><option>All</option><option>Move-in</option><option>Move-out</option><option>Renewal</option><option>Deposit</option><option>Inspection</option></select></div>
      <div className="operational-table-wrap"><table><thead><tr><th>PROPERTY / UNIT</th><th>PARTY & TYPE</th><th>DATE</th><th>STATUS</th><th></th></tr></thead><tbody>{filtered.map(item => <tr key={item.id}><td><b>{item.property}</b><small>{item.unit} · {item.id}</small></td><td>{item.party}<small>{item.kind}</small></td><td>{item.date}</td><td><span className={"operational-status " + item.status.toLowerCase().replace(" ", "-")}>{item.status}</span></td><td><button className="secondary-button" onClick={() => setSelected(item.id)}>Review</button></td></tr>)}</tbody></table>{!filtered.length && <div className="operational-empty">No matching lifecycle records.</div>}</div></section>
      <section className="panel lifecycle-panel"><div className="panel-heading"><div><span className="section-kicker">CREATE WORK ITEM</span><h2>Start a lifecycle event</h2></div></div><div className="lifecycle-form"><label>Resident / tenant<input value={newParty} onChange={e => setNewParty(e.target.value)} placeholder="Name or organization" /></label><label>Unit / premises<input value={newUnit} onChange={e => setNewUnit(e.target.value)} placeholder="e.g. B-204" /></label><label>Event type<select value={newKind} onChange={e => setNewKind(e.target.value as LifecycleItem["kind"])}><option>Move-in</option><option>Move-out</option><option>Renewal</option><option>Deposit</option><option>Inspection</option></select></label><label>Target date<input type="date" value={newDate} onChange={e => setNewDate(e.target.value)} /></label><button className="primary-button" onClick={create}>＋ Create lifecycle record</button></div><p className="booking-form-note">New records are illustrative and stay in this browser session.</p></section>
    </div>
    {selected && (() => { const item = items.find(x => x.id === selected); if (!item) return null; return <section className="panel lifecycle-review"><div className="panel-heading"><div><span className="section-kicker">RECORD REVIEW · {item.id}</span><h2>{item.kind} · {item.unit}</h2><p>{item.property} · {item.party} · {item.detail}</p></div><button className="secondary-button" onClick={() => setSelected(null)}>Close</button></div>
      {item.kind === "Deposit" && <div className="lifecycle-review-field"><label>Proposed deposit return (₹)<input inputMode="numeric" value={depositAmount} onChange={e => setDepositAmount(e.target.value)} /></label><p>Review deductions against the signed inventory and move-out condition report before confirming any return.</p></div>}
      {item.kind === "Inspection" && <div className="lifecycle-review-field"><label>Condition / inspection notes<textarea value={inspectionNotes[item.id] ?? ""} onChange={e => setInspectionNotes(x => ({ ...x, [item.id]: e.target.value }))} placeholder="Record condition, meter readings and follow-up actions…" /></label></div>}
      {item.kind === "Renewal" && <p className="booking-form-note">Check notice period, rent escalation, outstanding charges and required owner / tenant signatures before marking the renewal complete.</p>}
      {(item.kind === "Move-in" || item.kind === "Move-out") && <ul className="lifecycle-checklist"><li>Identity and tenancy documents reviewed</li><li>Inventory and condition report recorded</li><li>Keys, access cards and meter readings reconciled</li><li>Outstanding dues and deposit position checked</li></ul>}
      {item.status === "Awaiting owner" && <div className="lifecycle-decision"><label>Owner decision<select value={decision} onChange={e => setDecision(e.target.value)}><option>Approved</option><option>Needs changes</option><option>Declined</option></select></label><button className="primary-button" onClick={() => { setItems(xs => xs.map(x => x.id === item.id ? { ...x, status: decision === "Approved" ? "Completed" : "In review" } : x)); onNotice("Owner decision recorded locally. No owner notification or legal document was issued."); setSelected(null); }}>Record decision</button></div>}
      {item.status !== "Awaiting owner" && <button className="primary-button" onClick={() => updateStatus(item.id)}>Advance lifecycle status</button>}
      <p className="booking-form-note">Prototype only: no lease is executed, deposit is transferred, inspection is certified or owner is notified.</p>
    </section>; })()}
    <div className="operational-disclaimer">Local demo only · No legal lease workflow, e-signature, payment, bank transfer, identity verification, notification or persistent property record is connected.</div>
  </section>;
}
