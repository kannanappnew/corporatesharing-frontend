import { useMemo, useState } from "react";

type RecordStatus = "Open" | "In review" | "Completed";
type WorkRecord = { id: string; title: string; reference: string; owner: string; due: string; status: RecordStatus };

const initialRecords: Record<string, WorkRecord[]> = {
  Reports: [
    { id: "RPT-001", title: "Monthly operating performance", reference: "Portfolio · January 2027", owner: "Finance team", due: "05 Feb 2027", status: "In review" },
    { id: "RPT-002", title: "Occupancy and utilisation", reference: "All properties", owner: "Property team", due: "07 Feb 2027", status: "Open" },
    { id: "RPT-003", title: "Service-level performance", reference: "Facilities · January", owner: "Operations", due: "08 Feb 2027", status: "Completed" },
  ],
  Organizations: [
    { id: "ORG-0130", title: "Northstar Workspaces", reference: "Enterprise · 4 properties", owner: "Platform team", due: "12 Jan 2027", status: "In review" },
    { id: "ORG-0131", title: "Lakeview Communities", reference: "Growth · 2 properties", owner: "Platform team", due: "15 Jan 2027", status: "Open" },
  ],
  Subscriptions: [
    { id: "SUB-0204", title: "Northstar Workspaces", reference: "Enterprise · Annual", owner: "Billing team", due: "15 Jan 2027", status: "In review" },
    { id: "SUB-0205", title: "Lakeview Communities", reference: "Growth · Monthly", owner: "Billing team", due: "20 Jan 2027", status: "Open" },
  ],
};

const titleCase = (value: string) => value.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/&/g, "and");
const makeSeed = (title: string): WorkRecord[] => [
  { id: "CS-1001", title: title + " review", reference: "Portfolio · Current cycle", owner: "Operations team", due: "08 Jan 2027", status: "Open" },
  { id: "CS-1002", title: "Pending approval", reference: "Location 01 · Downtown", owner: "Organization team", due: "10 Jan 2027", status: "In review" },
  { id: "CS-1003", title: "Completed follow-up", reference: "Location 02 · Riverside", owner: "Property team", due: "12 Jan 2027", status: "Completed" },
];

export default function OperationalWorkspace({ active, role, onNotice }: { active: string; role: string; onNotice: (message: string) => void }) {
  const [records, setRecords] = useState<WorkRecord[]>(() => structuredClone(initialRecords[active] ?? makeSeed(active)));
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [reference, setReference] = useState("");
  const [owner, setOwner] = useState("");
  const filtered = useMemo(() => records.filter(item => (statusFilter === "All" || item.status === statusFilter) && (item.title + " " + item.reference + " " + item.id).toLowerCase().includes(query.toLowerCase())), [records, query, statusFilter]);
  const counts = useMemo(() => ({ open: records.filter(x => x.status === "Open").length, review: records.filter(x => x.status === "In review").length, completed: records.filter(x => x.status === "Completed").length }), [records]);
  const createRecord = () => {
    if (!title.trim() || !owner.trim()) { onNotice("Enter a record title and an owner before saving."); return; }
    const next: WorkRecord = { id: "CS-" + String(Date.now()).slice(-6), title: title.trim(), reference: reference.trim() || "General · " + active, owner: owner.trim(), due: "Not scheduled", status: "Open" };
    setRecords(current => [next, ...current]); setTitle(""); setReference(""); setOwner(""); setDialogOpen(false);
    onNotice(active + " record " + next.id + " was added to this local demo session.");
  };
  const cycleStatus = (record: WorkRecord) => {
    const next: RecordStatus = record.status === "Open" ? "In review" : record.status === "In review" ? "Completed" : "Open";
    setRecords(current => current.map(item => item.id === record.id ? { ...item, status: next } : item));
    onNotice(record.id + " moved to " + next + " in this local demo session.");
  };
  return <section className="operational-workspace">
    <div className="operational-heading"><div><span className="section-kicker">{role.toUpperCase()} WORKSPACE</span><h2>{active}</h2><p>Coordinate {active.toLowerCase()} across your portfolio with a shared operational view.</p></div><button className="primary-button" onClick={() => setDialogOpen(true)}>＋ Add {active.replace(/s$/, "")}</button></div>
    <div className="operational-metrics"><article><span>OPEN</span><b>{counts.open}</b></article><article><span>IN REVIEW</span><b>{counts.review}</b></article><article><span>COMPLETED</span><b>{counts.completed}</b></article><article><span>TOTAL RECORDS</span><b>{records.length}</b></article></div>
    <section className="panel operational-list"><div className="panel-heading"><div><span className="section-kicker">WORK QUEUE</span><h2>{active} register</h2></div><div className="operational-filters"><input aria-label={"Search " + active} placeholder="Search records…" value={query} onChange={event => setQuery(event.target.value)} /><select aria-label="Filter by status" value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option>All</option><option>Open</option><option>In review</option><option>Completed</option></select></div></div>
      {filtered.length ? <div className="operational-table-wrap"><table><thead><tr><th>RECORD</th><th>REFERENCE</th><th>OWNER</th><th>DUE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{filtered.map(item => <tr key={item.id}><td><b>{item.title}</b><small>{item.id}</small></td><td>{item.reference}</td><td>{item.owner}</td><td>{item.due}</td><td><span className={"operational-status " + item.status.toLowerCase().replace(" ", "-")}>{item.status}</span></td><td><button className="secondary-button" onClick={() => cycleStatus(item)}>{item.status === "Completed" ? "Reopen" : "Advance status"}</button></td></tr>)}</tbody></table></div> : <div className="operational-empty"><b>No matching records</b><span>Change the search or status filter to see more items.</span></div>}
    </section>
    <div className="operational-disclaimer">Prototype workspace · Changes are local to this demo session and are not saved to a live property or organization record.</div>
    {dialogOpen && <div className="modal-backdrop"><section className="booking-modal operational-dialog" role="dialog" aria-modal="true" aria-labelledby="operational-dialog-title"><div className="modal-heading"><div><span className="section-kicker">NEW WORKSPACE RECORD</span><h2 id="operational-dialog-title">Add {active.replace(/s$/, "")}</h2><p>Create an illustrative record for this demo workspace.</p></div><button className="modal-close" aria-label="Close dialog" onClick={() => setDialogOpen(false)}>×</button></div><label>Record title<input autoFocus value={title} onChange={event => setTitle(event.target.value)} placeholder="Enter a clear title" /></label><label>Reference / scope<input value={reference} onChange={event => setReference(event.target.value)} placeholder="Property, location or reporting period" /></label><label>Owner<input value={owner} onChange={event => setOwner(event.target.value)} placeholder="Responsible person or team" /></label><div className="modal-actions"><button className="secondary-button" onClick={() => setDialogOpen(false)}>Cancel</button><button className="primary-button" onClick={createRecord}>Save record</button></div></section></div>}
  </section>;
}
