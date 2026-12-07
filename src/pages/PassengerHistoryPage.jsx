import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getFareReceiptsByPassenger, deleteFareReceipt } from "../services/fareReceiptService";
import { readError, readMessage } from "../api/api";
import Feedback from "../components/Feedback";
import Loading from "../components/Loading";
import PageTitle from "../components/PageTitle";

export default function PassengerHistoryPage() {
  const {cardNumber}=useParams();
  const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[message,setMessage]=useState(""),[error,setError]=useState(false);
  async function load(clearMessage = true){setLoading(true);try{const response=await getFareReceiptsByPassenger(cardNumber);setRows(response.data);if(clearMessage){setMessage("");setError(false);}}catch(e){setMessage(readError(e));setError(true);}finally{setLoading(false);}}
  useEffect(()=>{load();},[cardNumber]);
  async function erase(id){if(!window.confirm("Delete this fare receipt?"))return;try{const response=await deleteFareReceipt(id);setMessage(readMessage(response,"Fare receipt deleted successfully"));setError(false);await load(false);}catch(e){setMessage(readError(e));setError(true);}}
  return <section><PageTitle title="Passenger fare receipt history" description={`Fare receipts for passenger card ${cardNumber}.`}/><Feedback message={message} error={error}/>
    <div className="panel table-panel">{loading?<Loading/>:rows.length===0?<p>No fare receipt yet</p>:<div className="table-wrap"><table><thead><tr><th>Issued date</th><th>Payment method</th><th>Note</th><th>Amount</th><th>Actions</th></tr></thead><tbody>
      {rows.map(r=><tr key={r.id}><td>{r.issuedDate}</td><td>{r.paymentMethod}</td><td>{r.note}</td><td>{r.amount}</td><td><button className="button small danger" onClick={()=>erase(r.id)}>Delete</button></td></tr>)}
    </tbody></table></div>}</div>
    <Link className="button secondary" to="/passengers">Back to passengers</Link>
  </section>;
}
