
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getDriverById,
  giveRouteToDriver,
  changeDriverBus
} from "../services/driverService";
import { getAllRoutes } from "../services/routeService";
import { getFreeBuses } from "../services/busService";
import { getPassengersOfDriver } from "../services/passengerService";
import { readError, readMessage } from "../api/api";
import Feedback from "../components/Feedback";
import Loading from "../components/Loading";
import PageTitle from "../components/PageTitle";

export default function DriverDetailPage() {
  const { id } = useParams();

  const [driver, setDriver] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [buses, setBuses] = useState([]);

  const [routeId, setRouteId] = useState("");
  const [busNumber, setBusNumber] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");

  async function load(clearMessage = true) {
    setLoading(true);

    try {
      const [d, p, r, b] = await Promise.all([
        getDriverById(id),
        getPassengersOfDriver(id),
        getAllRoutes(),
        getFreeBuses()
      ]);

      setDriver(d.data);
      setPassengers(Array.isArray(p.data) ? p.data : []);
      setRoutes(Array.isArray(r.data) ? r.data : []);
      setBuses(Array.isArray(b.data) ? b.data : []);

      if (clearMessage) {
        setMessage("");
        setError(false);
      }
    } catch (e) {
      setMessage(readError(e));
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function addRoute() {
    if (!routeId || actionLoading) return;

    setActionLoading("route");

    try {
      const response = await giveRouteToDriver(id, routeId);

      setMessage(readMessage(response));
      setError(false);
      setRouteId("");

      await load(false);
    } catch (e) {
      setMessage(readError(e));
      setError(true);
    } finally {
      setActionLoading("");
    }
  }

  async function assignBus() {
    if (!busNumber || actionLoading) return;

    setActionLoading("bus");

    try {
      const response = await changeDriverBus(
        id,
        Number(busNumber)
      );

      setMessage(readMessage(response));
      setError(false);
      setBusNumber("");

      await load(false);
    } catch (e) {
      setMessage(readError(e));
      setError(true);
    } finally {
      setActionLoading("");
    }
  }

  return (
    <section>
      <PageTitle
        title="Driver details"
        description="Driver profile, passengers and assignment management."
      />

      <Feedback message={message} error={error} />

      {loading ? (
        <Loading />
      ) : driver ? (
        <>
          <div className="panel detail-grid">
            <div>
              <span className="muted">Driver</span>

              <h2>
                {driver.firstName} {driver.lastName}
              </h2>

              <p>Licence: {driver.licenceNumber}</p>
              <p>Bus: {driver.bus?.busNumber ?? "-"}</p>

              <p>
                Routes:{" "}
                {(driver.routes || [])
                  .map(route => route.name)
                  .join(", ") || "-"}
              </p>
            </div>

            <div className="assignment-box">
              <h3>Give a route</h3>

              <select
                value={routeId}
                onChange={e => setRouteId(e.target.value)}
                disabled={Boolean(actionLoading)}
              >
                <option value="">Select route</option>

                {routes.map(route => (
                  <option key={route.id} value={route.id}>
                    {route.name}
                  </option>
                ))}
              </select>

              <button
                className="button primary"
                disabled={!routeId || Boolean(actionLoading)}
                onClick={addRoute}
              >
                {actionLoading === "route"
                  ? "Adding route..."
                  : "Add route"}
              </button>

              <h3>Change bus</h3>

              <select
                value={busNumber}
                onChange={e => setBusNumber(e.target.value)}
                disabled={Boolean(actionLoading)}
              >
                <option value="">Select free bus</option>

                {buses.map(bus => (
                  <option key={bus.id} value={bus.busNumber}>
                    {bus.busNumber} - {bus.name}
                  </option>
                ))}
              </select>

              <button
                className="button primary"
                disabled={!busNumber || Boolean(actionLoading)}
                onClick={assignBus}
              >
                {actionLoading === "bus"
                  ? "Changing bus..."
                  : "Change bus"}
              </button>
            </div>
          </div>

          <div className="panel table-panel">
            <h2>Passengers of this driver</h2>

            {passengers.length === 0 ? (
              <p>No passengers found for this driver.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>First name</th>
                      <th>Last name</th>
                      <th>Card number</th>
                      <th>Phone</th>
                    </tr>
                  </thead>

                  <tbody>
                    {passengers.map(passenger => (
                      <tr key={passenger.id}>
                        <td>{passenger.firstName}</td>
                        <td>{passenger.lastName}</td>
                        <td>{passenger.cardNumber}</td>
                        <td>{passenger.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : (
        <p>Driver not found.</p>
      )}

      <Link className="button secondary" to="/drivers">
        Back to drivers
      </Link>
    </section>
  );
}
