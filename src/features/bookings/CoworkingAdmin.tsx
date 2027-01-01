import { useMemo, useState } from "react";
import type { Booking, DashboardSnapshot, ResourceBlock } from "../../demo/types";

type Membership = { id:string; member:string; plan:"Flex"|"Dedicated"; location:string; start:string; end:string; status:"Active"|"Pending"|"Paused" };
type Props = { snapshot:DashboardSnapshot; bookings:Booking[]; blocks:ResourceBlock[]; onBlocksChange:(items:ResourceBlock[])=>void; initialTab:"availability"|"memberships"; onNotice:(message:string)=>void };

const resources = ["Focus seat · S01","Focus seat · S02","Focus seat · S03","Focus seat · S04","Focus seat · S05","Focus seat · S06","Meeting room","Additional rentable space"];
const seedMemberships:Membership[] = [
 {id:"MEM-201",member:"Aarav Menon",plan:"Flex",location:"Downtown",start:"2027-01-01",end:"2027-01-31",status:"Active"},
 {id:"MEM-202",member:"Northstar Studio",plan:"Dedicated",location:"Riverside",start:"2027-01-01",end:"2027-03-31",status:"Active"},
 {id:"MEM-203",member:"Mira Thomas",plan:"Flex",location:"Downtown",start:"2027-01-05",end:"2027-02-04",status:"Pending"}
];

export default function CoworkingAdmin({snapshot,bookings,blocks,onBlocksChange,initialTab,onNotice}:Props){
 const [tab,setTab]=useState(initialTab);
 const [calendarMode,setCalendarMode]=useState<"day"|"week"|"month">("week");
 const [calendarDate,setCalendarDate]=useState("2027-01-02");
 const [memberships,setMemberships]=useState(seedMemberships);
 const [location,setLocation]=useState("Downtown");
 const [resource,setResource]=useState(resources[0]);
 const [start,setStart]=useState("2027-01-02T09:00");
 const [end,setEnd]=useState("2027-01-02T13:00");
 const [reason,setReason]=useState("Maintenance");
 const [member,setMember]=useState("");
 const [plan,setPlan]=useState<"Flex"|"Dedicated">("Flex");
 const [memberLocation,setMemberLocation]=useState("Downtown");
 const [memberStart,setMemberStart]=useState("2027-01-02");
 const [memberEnd,setMemberEnd]=useState("2027-01-31");
 const [filter,setFilter]=useState("All");
 const [showBlock,setShowBlock]=useState(false);
 const [showMember,setShowMember]=useState(false);
 const visibleResources=location==="Riverside"?resources:resources.filter(item=>item!=="Additional rentable space");
 const matchingBlocks=useMemo(()=>blocks.filter(block=>block.location===location),[blocks,location]);
 const rangeStart=new Date(calendarDate+"T00:00:00");
 const rangeEnd=new Date(rangeStart);
 if(calendarMode==="day")rangeEnd.setDate(rangeEnd.getDate()+1);else if(calendarMode==="week"){rangeStart.setDate(rangeStart.getDate()-rangeStart.getDay());rangeEnd.setTime(rangeStart.getTime());rangeEnd.setDate(rangeEnd.getDate()+7);}else{rangeStart.setDate(1);rangeEnd.setTime(rangeStart.getTime());rangeEnd.setMonth(rangeEnd.getMonth()+1);}\n const schedule=[...bookings.filter(b=>b.location===location&&b.startsAt&&b.endsAt&&b.status!=="Cancelled"&&new Date(b.startsAt)<rangeEnd&&new Date(b.endsAt)>rangeStart).map(b=>({id:b.id,resource:b.resource,start:b.startsAt!,end:b.endsAt!,label:b.customer,kind:"Booking"})),...matchingBlocks.filter(b=>new Date(b.start)<rangeEnd&&new Date(b.end)>rangeStart).map(b=>({id:b.id,resource:b.resource,start:b.start,end:b.end,label:b.reason,kind:"Blocked"}))].sort((a,b)=>a.start.localeCompare(b.start));
 const addBlock=()=>{
  if(!start||!end||new Date(end)<=new Date(start)){onNotice("Choose a valid block end after its start.");return;}
  const collision=blocks.some(b=>b.location===location&&b.resource===resource&&new Date(start)<new Date(b.end)&&new Date(end)>new Date(b.start))||bookings.some(b=>b.status!=="Cancelled"&&b.location===location&&b.resource===resource&&!!b.startsAt&&!!b.endsAt&&new Date(start)<new Date(b.endsAt!)&&new Date(end)>new Date(b.startsAt!));
  if(collision){onNotice("This resource already has an overlapping block. Choose another time range.");return;}
  onBlocksChange([{id:"BLK-"+(100+blocks.length+1),location,resource,start,end,reason},...blocks]);
  setShowBlock(false);onNotice("Availability block saved locally for "+resource+".");
 };
 const addMembership=()=>{
  if(!member.trim()||new Date(memberEnd)<new Date(memberStart)){onNotice("Enter a member name and a valid membership date range.");return;}
  const item:Membership={id:"MEM-"+(201+memberships.length),member:member.trim(),plan,location:memberLocation,start:memberStart,end:memberEnd,status:"Active"};
  setMemberships(current=>[item,...current]);setShowMember(false);onNotice(plan+" membership created in local demo data.");
 };
 return <div className="booking-workspace">
  <div className="booking-toolbar"><div><span className="section-kicker">COWORKING OPERATIONS</span><h2>{tab==="availability"?"Resource availability":"Membership management"}</h2><p>{tab==="availability"?"Review resource schedules and block time for maintenance or private use.":"Manage monthly Flex and Dedicated memberships."}</p></div><button className="primary-button" onClick={()=>tab==="availability"?setShowBlock(true):setShowMember(true)}><span>＋</span>{tab==="availability"?"Block availability":"Add membership"}<b>↗</b></button></div>
  <div className="ops-tabs"><button className={tab==="availability"?"selected":""} onClick={()=>setTab("availability")}>Availability & blocks</button><button className={tab==="memberships"?"selected":""} onClick={()=>setTab("memberships")}>Memberships</button></div>
  {tab==="availability"?<>
   <section className="panel availability-panel"><div className="panel-heading"><div><span className="section-kicker">RESOURCE SCHEDULE</span><h2>Location resource view</h2></div><select aria-label="Select location" value={location} onChange={e=>{setLocation(e.target.value);setResource(resources[0]);}}><option>Downtown</option><option>Riverside</option></select></div>
    <div className="availability-resource-grid">{visibleResources.map((item,index)=><article className="availability-resource" key={item}><div><span className="resource-mini-icon">{item.includes("Meeting")?"▤":item.includes("Additional")?"⌂":"⌖"}</span><b>{item}</b></div><small>{index<6?"Coworking seat":item.includes("Meeting")?"1 room":"Additional rentable area"}</small><span className="resource-availability">{matchingBlocks.some(b=>b.resource===item)?"Has scheduled blocks":"No blocks scheduled"}</span></article>)}</div>
   </section>
   <section className="panel schedule-panel-full"><div className="panel-heading"><div><span className="section-kicker">BOOKINGS + BLOCKS</span><h2>Shared resource calendar</h2></div><div className="schedule-controls"><input aria-label="Calendar date" type="date" value={calendarDate} onChange={e=>setCalendarDate(e.target.value)}/><select aria-label="Calendar view" value={calendarMode} onChange={e=>setCalendarMode(e.target.value as "day"|"week"|"month")}><option value="day">Day</option><option value="week">Week</option><option value="month">Month</option></select></div></div><div className="schedule-list">{schedule.length===0?<div className="availability-empty"><span>◷</span><b>No timestamped activity in this range</b><small>Create a booking or block to see it on the shared calendar.</small></div>:schedule.map(item=><div className="schedule-entry" key={item.id}><span className={item.kind==="Blocked"?"schedule-mark blocked":"schedule-mark"}></span><div><b>{item.resource} · {item.label}</b><small>{item.kind} · {new Date(item.start).toLocaleString("en-IN")} – {new Date(item.end).toLocaleString("en-IN")}</small></div><span className="schedule-kind">{item.kind}</span></div>)}</div></section>\n   <section className="panel booking-list-panel"><div className="panel-heading"><div><span className="section-kicker">BLOCK REGISTER</span><h2>Scheduled unavailability</h2></div><span className="task-count">{blocks.length} blocks</span></div>
    {blocks.length===0?<div className="availability-empty"><span>◷</span><b>No resource blocks yet</b><small>Block a seat, meeting room or rentable space for maintenance, private use or another reason.</small></div>:<div className="table-wrap"><table><thead><tr><th>RESOURCE</th><th>LOCATION</th><th>FROM</th><th>UNTIL</th><th>REASON</th><th/></tr></thead><tbody>{blocks.map(b=><tr key={b.id}><td><b>{b.resource}</b><small>{b.id}</small></td><td>{b.location}</td><td>{new Date(b.start).toLocaleString("en-IN")}</td><td>{new Date(b.end).toLocaleString("en-IN")}</td><td>{b.reason}</td><td><button className="row-arrow" aria-label={"Remove "+b.id} onClick={()=>onBlocksChange(blocks.filter(x=>x.id!==b.id))}>×</button></td></tr>)}</tbody></table></div>}
   </section>
  </>:<>
   <div className="membership-plan-grid"><article><span>FLEX MEMBERSHIP</span><h3>Work where it works.</h3><p>Monthly access to shared coworking inventory, subject to availability and booking rules.</p><b>Flexible monthly access</b></article><article><span>DEDICATED MEMBERSHIP</span><h3>Your place, reserved.</h3><p>Monthly dedicated seat allocation with a consistent workspace location.</p><b>Dedicated monthly allocation</b></article></div>
   <section className="panel booking-list-panel"><div className="panel-heading"><div><span className="section-kicker">MEMBER REGISTER</span><h2>Memberships</h2></div><select aria-label="Filter membership status" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Active</option><option>Pending</option><option>Paused</option></select></div><div className="table-wrap"><table><thead><tr><th>MEMBER</th><th>PLAN</th><th>LOCATION</th><th>START</th><th>END</th><th>STATUS</th><th/></tr></thead><tbody>{memberships.filter(m=>filter==="All"||m.status===filter).map(m=><tr key={m.id}><td><b>{m.member}</b><small>{m.id}</small></td><td><span className="plan-chip">{m.plan}</span></td><td>{m.location}</td><td>{m.start}</td><td>{m.end}</td><td><span className="booking-status">{m.status}</span></td><td><button className="row-arrow" aria-label={"Pause "+m.member} onClick={()=>setMemberships(current=>current.map(x=>x.id===m.id?{...x,status:x.status==="Paused"?"Active":"Paused"}:x))}>Ⅱ</button></td></tr>)}</tbody></table></div></section>
  </>}
  {showBlock&&<div className="modal-backdrop"><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="block-title"><div className="modal-heading"><div><span className="section-kicker">RESOURCE CONTROL</span><h2 id="block-title">Block availability</h2><p>Set an exact date and time range for one resource.</p></div><button className="modal-close" onClick={()=>setShowBlock(false)}>×</button></div><label>Location<select value={location} onChange={e=>{setLocation(e.target.value);setResource(resources[0]);}}><option>Downtown</option><option>Riverside</option></select></label><label>Resource<select value={resource} onChange={e=>setResource(e.target.value)}>{visibleResources.map(r=><option key={r}>{r}</option>)}</select></label><div className="form-two-col"><label>Start<input type="datetime-local" value={start} onChange={e=>setStart(e.target.value)}/></label><label>End<input type="datetime-local" value={end} onChange={e=>setEnd(e.target.value)}/></label></div><label>Reason<select value={reason} onChange={e=>setReason(e.target.value)}><option>Maintenance</option><option>Private reservation</option><option>Cleaning</option><option>Operational hold</option><option>Other</option></select></label><div className="booking-form-note">Blocks are checked against timestamped bookings and other blocks for the same resource. Sample records without timestamps remain display-only.</div><div className="modal-actions"><button className="secondary-button" onClick={()=>setShowBlock(false)}>Cancel</button><button className="primary-button" onClick={addBlock}>Save block ↗</button></div></section></div>}
  {showMember&&<div className="modal-backdrop"><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="member-title"><div className="modal-heading"><div><span className="section-kicker">MEMBERSHIP ADMIN</span><h2 id="member-title">Add membership</h2><p>Create a monthly Flex or Dedicated demo membership.</p></div><button className="modal-close" onClick={()=>setShowMember(false)}>×</button></div><label>Member or company<input value={member} onChange={e=>setMember(e.target.value)} placeholder="Member name"/></label><div className="form-two-col"><label>Plan<select value={plan} onChange={e=>setPlan(e.target.value as "Flex"|"Dedicated")}><option>Flex</option><option>Dedicated</option></select></label><label>Location<select value={memberLocation} onChange={e=>setMemberLocation(e.target.value)}><option>Downtown</option><option>Riverside</option></select></label></div><div className="form-two-col"><label>Start date<input type="date" value={memberStart} onChange={e=>setMemberStart(e.target.value)}/></label><label>End date<input type="date" value={memberEnd} onChange={e=>setMemberEnd(e.target.value)}/></label></div><div className="booking-form-note">Prototype membership only. No recurring billing, access credential or real entitlement is activated.</div><div className="modal-actions"><button className="secondary-button" onClick={()=>setShowMember(false)}>Cancel</button><button className="primary-button" onClick={addMembership}>Save membership ↗</button></div></section></div>}
 </div>;
}
