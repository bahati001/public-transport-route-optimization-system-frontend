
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
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const [passengers, drivers, buses, trips] = await Promise.all([
          getAllPassengers(),
          getAllDrivers(),
          getFreeBuses(),
          getAllTrips()
        ]);

        if (!active) return;

        const passengerRows = Array.isArray(passengers.data)
          ? passengers.data
          : [];

        const driverRows = Array.isArray(drivers.data)
          ? drivers.data
          : [];

        const busRows = Array.isArray(buses.data)
          ? buses.data
          : [];

        const tripRows = Array.isArray(trips.data)
          ? trips.data
          : [];

        setStats({
          passengers: passengerRows.length,
          drivers: driverRows.length,
          freeBuses: busRows.length,
          statuses: ["BOOKED", "BOARDED", "ARRIVED", "CANCELLED"].map(
            status => ({
              status,
              count: tripRows.filter(trip => trip.status === status).length
            })
          )
        });
      } catch (error) {
        if (active) {
          setError(readError(error));
          setStats(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [retry]);

  return (
    <section>
      <PageTitle
        title="Welcome to Public Transport Route Optimization System"
        description="Manage routes, buses, drivers, passengers and trips for public transport services in Kigali."
      />

      <div className="hero">
        <div>
          <span className="eyebrow">PUBLIC TRANSPORT MANAGEMENT</span>
          <h2>Plan journeys. Coordinate transport. Serve passengers.</h2>
          <p>
            Use the menu to manage transport records and follow each trip
            from booking to arrival.
          </p>
          <Link className="button light" to="/trips">
            View trips
          </Link>
        </div>

        <div className="hero-art" aria-hidden="true">
          🚌
        </div>
      </div>

      <Feedback message={error} error />

      {loading ? (
        <Loading />
      ) : error ? (
        <div className="panel">
          <p>Dashboard information could not be loaded.</p>
          <button
            className="button primary"
            onClick={() => setRetry(value => value + 1)}
          >
            Try again
          </button>
        </div>
      ) : stats ? (
        <div className="stats-grid">
          <div className="stat-card">
            <span>Passengers</span>
            <strong>{stats.passengers}</strong>
          </div>

          <div className="stat-card">
            <span>Drivers</span>
            <strong>{stats.drivers}</strong>
          </div>

          <div className="stat-card">
            <span>Free buses</span>
            <strong>{stats.freeBuses}</strong>
          </div>

          <div className="stat-card">
            <span>Trip statuses</span>
            {stats.statuses.map(item => (
              <p key={item.status}>
                {item.status}: <b>{item.count}</b>
              </p>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
