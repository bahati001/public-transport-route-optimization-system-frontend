import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAllTrips, getTripsByStatus, updateTripStatus, deleteTrip, getTripsBetween } from "../services/tripService";
import { readError, readMessage } from "../api/api";
import Feedback from "../components/Feedback";
import Loading from "../components/Loading";
import PageTitle from "../components/PageTitle";

const statuses = ["BOOKED","BOARDED","ARRIVED","CANCELLED"];
export default function TripPage() {
  const location = useLocation();
  const [status,setStatus] = useState("All"), [rows,setRows] = useState([]);
  const [loading,setLoading] = useState(true), [message,setMessage] = useState(""), [error,setError] = useState(false);
  const [from,setFrom] = useState(""), [to,setTo] = useState("");
  async function load(clearMessage = true) {
    setLoading(true);
    try { const response=status==="All"?await getAllTrips():await getTripsByStatus(status); setRows(response.data); if (clearMessage) { setMessage(""); setError(false); } }
    catch(e){setMessage(readError(e));setError(true);}
    finally{setLoading(false);}
  }
  useEffect(()=>{load();},[status]);

  async function setTripStatus(id,next) {
    try { const response=await updateTripStatus(id,next);setMessage(readMessage(response));setError(false);await load(false); }
    catch(e){setMessage(readError(e));setError(true);}
  }
  async function erase(id) {
    if(!window.confirm("Delete this trip?")) return;
    try {const response=await deleteTrip(id);setMessage(readMessage(response));setError(false);await load(false);}
    catch(e){setMessage(readError(e));setError(true);}
  }
  async function showBetween() {
    if(!from||!to){setMessage("Choose both dates first.");setError(true);return;}
    setLoading(true);
    try{const response=await getTripsBetween(from,to);setRows(response.data);setMessage("");setError(false);}
    catch(e){setMessage(readError(e));setError(true);}
    finally{setLoading(false);}
  }

  return <section><PageTitle title="Trips" description="View journeys, filter by status and update each trip's progress." action={<Link className="button primary" to="/trips/new">+ New trip</Link>}/>
    <Feedback message={message || location.state?.message} error={error}/>
    <div className="panel filter-panel"><label>Filter by status<select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
      <div className="date-filter"><label>From<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>To<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label><button className="button secondary" onClick={showBetween}>Show</button><button className="button text-button" onClick={load}>Reset filter</button></div>
    </div>
    <div className="panel table-panel"><h2>Trip list</h2>{loading?<Loading/>:rows.length===0?<p className="empty-state">No trips found.</p>:<div className="table-wrap"><table><thead><tr><th>Date</th><th>Passenger</th><th>Driver</th><th>Boarding stop</th><th>Fare</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {rows.map(t=><tr key={t.id}><td><Link className="table-link" to={`/trips/${t.id}`}>{t.tripDate}</Link></td><td>{t.passenger?.firstName} {t.passenger?.lastName}</td><td>{t.driver?.firstName} {t.driver?.lastName}</td><td>{t.boardingStop}</td><td>{t.fare}</td><td><span className={`status ${t.status?.toLowerCase()}`}>{t.status}</span></td><td><div className="row-actions">
        {t.status==="BOOKED"&&<><button className="button small info" onClick={()=>setTripStatus(t.id,"BOARDED")}>BOARDED</button><button className="button small danger" onClick={()=>setTripStatus(t.id,"CANCELLED")}>CANCELLED</button></>}
        {t.status==="BOARDED"&&<><button className="button small success" onClick={()=>setTripStatus(t.id,"ARRIVED")}>ARRIVED</button><button className="button small danger" onClick={()=>setTripStatus(t.id,"CANCELLED")}>CANCELLED</button></>}
        <button className="button small secondary" onClick={()=>erase(t.id)}>Delete</button>
      </div></td></tr>)}
    </tbody></table></div>}</div>
  </section>;
}
