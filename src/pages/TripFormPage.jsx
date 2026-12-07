import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllPassengers } from "../services/passengerService";
import { getAllDrivers } from "../services/driverService";
import { createTrip } from "../services/tripService";
import { readError, readMessage } from "../api/api";
import Feedback from "../components/Feedback";
import Loading from "../components/Loading";
import PageTitle from "../components/PageTitle";

export default function TripFormPage() {
  const navigate=useNavigate();
  const [passengers,setPassengers]=useState([]),[drivers,setDrivers]=useState([]);
  const [form,setForm]=useState({passengerId:"",driverId:"",tripDate:"",boardingStop:"",fare:""});
  const [message,setMessage]=useState(""),[error,setError]=useState(false),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false);
  useEffect(()=>{Promise.all([getAllPassengers(),getAllDrivers()]).then(([p,d])=>{setPassengers(p.data);setDrivers(d.data);}).catch(e=>{setMessage(readError(e));setError(true);}).finally(()=>setLoading(false));},[]);
  function change(e){setForm({...form,[e.target.name]:e.target.value});}
  async function submit(e){
    e.preventDefault();setSaving(true);
    const body={tripDate:form.tripDate,boardingStop:form.boardingStop,fare:Number(form.fare),passenger:{id:form.passengerId},driver:{id:form.driverId}};
    try{const response=await createTrip(body);setMessage(readMessage(response,"Trip saved successfully"));setError(false);navigate("/trips", { state: { message: readMessage(response, "Trip saved successfully") } });}
    catch(e){setMessage(readError(e));setError(true);}
    finally{setSaving(false);}
  }
  return <section><PageTitle title="Create a new trip" description="Book a journey by selecting a passenger, driver and travel details."/>
    <Feedback message={message} error={error}/>{loading?<Loading/>:<div className="panel form-panel"><form className="form-grid" onSubmit={submit}>
      <label><span>Passenger</span><select name="passengerId" value={form.passengerId} onChange={change} required><option value="">Select passenger</option>{passengers.map(p=><option key={p.id} value={p.id}>{p.firstName} {p.lastName} — {p.cardNumber}</option>)}</select></label>
      <label><span>Driver</span><select name="driverId" value={form.driverId} onChange={change} required><option value="">Select driver</option>{drivers.map(d=><option key={d.id} value={d.id}>{d.firstName} {d.lastName}</option>)}</select></label>
      <label><span>Trip date</span><input type="date" name="tripDate" value={form.tripDate} onChange={change} required/></label>
      <label><span>Boarding stop</span><input name="boardingStop" value={form.boardingStop} onChange={change} required/></label>
      <label><span>Fare</span><input type="number" min="0" name="fare" value={form.fare} onChange={change} required/></label>
      <div className="form-actions"><button className="button primary" disabled={saving}>{saving?"Saving...":"Save trip"}</button><Link className="button secondary" to="/trips">Cancel</Link></div>
    </form></div>}</section>;
}
