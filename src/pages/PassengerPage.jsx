
import { useState } from "react";
import { Link } from "react-router-dom";
import CrudPage from "../components/CrudPage";
import Feedback from "../components/Feedback";
import { readError } from "../api/api";
import {
  getAllPassengers,
  searchPassengersByLastName,
  createPassenger,
  updatePassenger,
  deletePassenger
} from "../services/passengerService";

export default function PassengerPage() {
  const [search, setSearch] = useState("");
  const [searchRows, setSearchRows] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);

  async function searchNow() {
    const lastName = search.trim();

    if (!lastName) {
      setMessage("Please enter a last name to search.");
      setError(true);
      return;
    }

    try {
      const response = await searchPassengersByLastName(lastName);
      const results = Array.isArray(response.data)
        ? response.data
        : [];

      setSearchRows(results);
      setMessage(
        results.length
          ? `Found ${results.length} passenger(s).`
          : "No passenger found."
      );
      setError(false);
    } catch (e) {
      setMessage(readError(e));
      setError(true);
    }
  }

  function showAllPassengers() {
    setSearch("");
    setSearchRows(null);
    setMessage("");
    setError(false);
    setReloadToken(value => value + 1);
  }

  const toolbar = (
    <div className="toolbar search-toolbar">
      <label className="search-label">
        Search by last name
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") {
              searchNow();
            }
          }}
          placeholder="Enter last name"
        />
      </label>

      <button className="button primary" onClick={searchNow}>
        Search
      </button>

      <button
        className="button secondary"
        onClick={showAllPassengers}
      >
        Show all
      </button>
    </div>
  );

  return (
    <>
      <CrudPage
        title="Passengers"
        description="Register passengers, update their details and search by last name."
        fields={[
          {
            name: "firstName",
            label: "First name",
            minLength: 2,
            maxLength: 50,
            pattern: "[A-Za-zÀ-ÿ' -]+",
            title: "Enter a valid first name."
          },
          {
            name: "lastName",
            label: "Last name",
            minLength: 2,
            maxLength: 50,
            pattern: "[A-Za-zÀ-ÿ' -]+",
            title: "Enter a valid last name."
          },
          {
            name: "cardNumber",
            label: "Card number",
            minLength: 3,
            maxLength: 30
          },
          {
            name: "phone",
            label: "Phone",
            type: "tel",
            minLength: 9,
            maxLength: 15,
            pattern: "[+]?[0-9 -]{9,15}",
            title: "Enter a valid phone number."
          }
        ]}
        columns={[
          { key: "firstName", label: "First name" },
          { key: "lastName", label: "Last name" },
          { key: "cardNumber", label: "Card number" },
          { key: "phone", label: "Phone" }
        ]}
        getAll={getAllPassengers}
        create={createPassenger}
        update={updatePassenger}
        remove={deletePassenger}
        initialForm={{
          firstName: "",
          lastName: "",
          cardNumber: "",
          phone: ""
        }}
        rowActions={row => (
          <Link
            className="button small info"
            to={`/passengers/${encodeURIComponent(row.cardNumber)}/fare-receipts`}
          >
            History
          </Link>
        )}
        toolbar={toolbar}
        rowsOverride={searchRows === null ? undefined : searchRows}
        emptyText={
          searchRows === null
            ? "No records found."
            : "No passenger found."
        }
        reloadToken={reloadToken}
      />

      <Feedback message={message} error={error} />
    </>
  );
}
