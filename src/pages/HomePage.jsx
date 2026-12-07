import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import Feedback from "../components/Feedback";
import Loading from "../components/Loading";
import { readError } from "../api/api";
import { getAllPassengers } from "../services/passengerService";
import { getAllDrivers } from "../services/driverService";
import { getFreeBuses } from "../services/busService";
import { getAllTrips } from "../services/tripService";

export default function HomePage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getAllPassengers(), getAllDrivers(), getFreeBuses(), getAllTrips()])
      .then(([passengers, drivers, buses, trips]) => {
        const tripRows = Array.isArray(trips.data) ? trips.data : [];
        setStats({
          passengers: passengers.data.length,
          drivers: drivers.data.length,
          freeBuses: buses.data.length,
          statuses: ["BOOKED", "BOARDED", "ARRIVED", "CANCELLED"].map(status => ({
            status, count: tripRows.filter(trip => trip.status === status).length
          }))
        });
      })
      .catch(error => setError(readError(error)));
  }, []);

  return <section>
    <PageTitle title="Welcome to Public Transport Route Optimization System" description="Manage routes, buses, drivers, passengers and trips for public transport services in Kigali." />
    <div className="hero">
      <div><span className="eyebrow">PUBLIC TRANSPORT MANAGEMENT</span><h2>Plan journeys. Coordinate transport. Serve passengers.</h2>
        <p>Use the menu to manage transport records and follow each trip from booking to arrival.</p>
        <Link className="button light" to="/trips">View trips</Link>
      </div>
      <div className="hero-art" aria-hidden="true">🚌</div>
    </div>
    <Feedback message={error} error />
    {!stats ? <Loading /> : <div className="stats-grid">
      <div className="stat-card"><span>Passengers</span><strong>{stats.passengers}</strong></div>
      <div className="stat-card"><span>Drivers</span><strong>{stats.drivers}</strong></div>
      <div className="stat-card"><span>Free buses</span><strong>{stats.freeBuses}</strong></div>
      <div className="stat-card"><span>Trip statuses</span>{stats.statuses.map(item => <p key={item.status}>{item.status}: <b>{item.count}</b></p>)}</div>
    </div>}
  </section>;
}
