import { useState } from "react";
import { Link } from "react-router-dom";
import CrudPage from "../components/CrudPage";
import Feedback from "../components/Feedback";
import { readError } from "../api/api";
import { getAllPassengers, searchPassengersByLastName, createPassenger, updatePassenger, deletePassenger } from "../services/passengerService";

export default function PassengerPage() {
  const [search, setSearch] = useState("");
  const [searchRows, setSearchRows] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);
  async function searchNow() {
    try {
      const response = await searchPassengersByLastName(search);
      setSearchRows(response.data);
      setMessage(response.data.length ? `Found ${response.data.length} passenger(s).` : "No passenger found");
      setError(false);
    } catch (e) { setMessage(readError(e)); setError(true); }
  }
  const toolbar = <div className="toolbar search-toolbar">
    <label className="search-label">Search by lastName <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Enter last name" /></label>
    <button className="button primary" onClick={searchNow}>Search</button>
    <button className="button secondary" onClick={()=>{setSearch("");setSearchRows(null);setMessage("");setReloadToken(value=>value+1);}}>Show all</button>
  </div>;
  return <>
    <CrudPage title="Passengers" description="Register passengers, update their details and search by last name."
      fields={[{name:"firstName",label:"First name"},{name:"lastName",label:"Last name"},{name:"cardNumber",label:"Card number"},{name:"phone",label:"Phone"}]}
      columns={[{key:"firstName",label:"First name"},{key:"lastName",label:"Last name"},{key:"cardNumber",label:"Card number"},{key:"phone",label:"Phone"}]}
      getAll={getAllPassengers} create={createPassenger} update={updatePassenger} remove={deletePassenger}
      initialForm={{firstName:"",lastName:"",cardNumber:"",phone:""}}
      rowActions={row=><Link className="button small info" to={`/passengers/${encodeURIComponent(row.cardNumber)}/fare-receipts`}>History</Link>}
      toolbar={toolbar} rowsOverride={searchRows === null ? undefined : searchRows} emptyText={searchRows === null ? "No records found." : "No passenger found"} reloadToken={reloadToken} />
    <Feedback message={message} error={error}/>
  </>;
}
