import { NavLink, Outlet } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/passengers", "Passengers"],
  ["/drivers", "Drivers"],
  ["/routes", "Routes"],
  ["/buses", "Buses"],
  ["/trips", "Trips"]
];

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">PT</div>
        <div className="brand-title">Public Transport Route Optimization System</div>
      </header>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            {label}
          </NavLink>
        ))}
      </nav>
      <main className="content"><Outlet /></main>
      <footer className="footer">Public Transport Route Optimization System · Kigali</footer>
    </div>
  );
}
