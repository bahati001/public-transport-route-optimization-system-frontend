import { useState } from "react";
import CrudPage from "../components/CrudPage";
import { getAllBuses, getFreeBuses, createBus, updateBus, deleteBus } from "../services/busService";
import { readError } from "../api/api";

export default function BusPage() {
  const [freeRows, setFreeRows] = useState(undefined);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);
  async function showFree() {
    try { const response = await getFreeBuses(); setFreeRows(response.data); setMessage("Showing buses without an assigned driver."); setError(false); }
    catch (e) { setMessage(readError(e)); setError(true); }
  }
  const toolbar = <div className="toolbar">
    <button className="button secondary" onClick={() => { setFreeRows(undefined); setMessage(""); setReloadToken(value => value + 1); }}>All buses</button>
    <button className="button primary" onClick={showFree}>Free buses</button>
    {message && <span className={error ? "inline-error" : "inline-success"}>{message}</span>}
  </div>;
  return <CrudPage title="Buses" description="Manage the fleet and identify buses that are not assigned to drivers."
    fields={[{ name: "busNumber", label: "Bus number", type: "number" }, { name: "name", label: "Bus name" }]}
    columns={[{ key: "busNumber", label: "Bus number" }, { key: "name", label: "Bus name" }]}
    getAll={getAllBuses} create={createBus} update={updateBus} remove={deleteBus}
    initialForm={{ busNumber: "", name: "" }} normalize={form => ({ ...form, busNumber: Number(form.busNumber) })}
    toolbar={toolbar} rowsOverride={freeRows} emptyText="No buses found." reloadToken={reloadToken} />;
}
