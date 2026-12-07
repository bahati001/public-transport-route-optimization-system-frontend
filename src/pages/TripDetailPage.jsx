import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTripById } from "../services/tripService";
import { createFareReceipt } from "../services/fareReceiptService";
import { readError, readMessage } from "../api/api";
import Feedback from "../components/Feedback";
import Loading from "../components/Loading";
import PageTitle from "../components/PageTitle";

export default function TripDetailPage() {
  const {id}=useParams();
  const [trip,setTrip]=useState(null),[loading,setLoading]=useState(true);
  const [form,setForm]=useState({paymentMethod:"",note:"",amount:""});
  const [message,setMessage]=useState(""),[error,setError]=useState(false),[saving,setSaving]=useState(false);
  async function load(){setLoading(true);try{const response=await getTripById(id);setTrip(response.data);setMessage("");setError(false);}catch(e){setMessage(readError(e));setError(true);}finally{setLoading(false);}}
  useEffect(()=>{load();},[id]);
  function change(e){setForm({...form,[e.target.name]:e.target.value});}
  async function submit(e){e.preventDefault();setSaving(true);try{const response=await createFareReceipt(id,{...form,amount:Number(form.amount)});setMessage(readMessage(response,"Fare receipt saved successfully"));setError(false);setForm({paymentMethod:"",note:"",amount:""});}catch(e){setMessage(readError(e));setError(true);}finally{setSaving(false);}}
  return <section><PageTitle title="Trip details" description="View trip information and issue a fare receipt after arrival."/><Feedback message={message} error={error}/>
    {loading?<Loading/>:trip&&<>
      <div className="panel detail-grid"><div><span className="muted">Trip date</span><h2>{trip.tripDate}</h2><p>Passenger: {trip.passenger?.firstName} {trip.passenger?.lastName}</p><p>Driver: {trip.driver?.firstName} {trip.driver?.lastName}</p><p>Boarding stop: {trip.boardingStop}</p><p>Fare: {trip.fare}</p><p>Status: <span className={`status ${trip.status?.toLowerCase()}`}>{trip.status}</span></p></div>
        <div className="assignment-box"><h3>Fare receipt</h3>{trip.status!=="ARRIVED"?<p>Fare receipts are only for ARRIVED trips</p>:<form className="form-grid" onSubmit={submit}>
          <label><span>Payment method</span><input name="paymentMethod" value={form.paymentMethod} onChange={change} required/></label>
          <label><span>Note</span><input name="note" value={form.note} onChange={change} required/></label>
          <label><span>Amount</span><input type="number" min="0" name="amount" value={form.amount} onChange={change} required/></label>
          <button className="button primary" disabled={saving}>{saving?"Saving...":"Save fare receipt"}</button>
        </form>}</div>
      </div>
      {trip.passenger?.cardNumber&&<Link className="button secondary" to={`/passengers/${encodeURIComponent(trip.passenger.cardNumber)}/fare-receipts`}>See all the fare receipts of this passenger</Link>}
    </>}
  </section>;
}
