import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import RoutePage from "./pages/RoutePage";
import BusPage from "./pages/BusPage";
import PassengerPage from "./pages/PassengerPage";
import DriverPage from "./pages/DriverPage";
import DriverDetailPage from "./pages/DriverDetailPage";
import TripPage from "./pages/TripPage";
import TripFormPage from "./pages/TripFormPage";
import TripDetailPage from "./pages/TripDetailPage";
import PassengerHistoryPage from "./pages/PassengerHistoryPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="routes" element={<RoutePage />} />
        <Route path="buses" element={<BusPage />} />
        <Route path="passengers" element={<PassengerPage />} />
        <Route path="drivers" element={<DriverPage />} />
        <Route path="drivers/:id" element={<DriverDetailPage />} />
        <Route path="trips" element={<TripPage />} />
        <Route path="trips/new" element={<TripFormPage />} />
        <Route path="trips/:id" element={<TripDetailPage />} />
        <Route path="passengers/:cardNumber/fare-receipts" element={<PassengerHistoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
