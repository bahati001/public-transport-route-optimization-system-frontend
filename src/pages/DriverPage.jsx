
import { Link } from "react-router-dom";
import CrudPage from "../components/CrudPage";
import {
  getAllDrivers,
  createDriver,
  updateDriver,
  deleteDriver
} from "../services/driverService";

export default function DriverPage() {
  return (
    <CrudPage
      title="Drivers"
      description="Manage drivers and view their assigned bus and approved routes."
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
          name: "licenceNumber",
          label: "Licence number",
          minLength: 3,
          maxLength: 30,
          pattern: "[A-Za-z0-9-]+",
          title: "Use letters, numbers and hyphens only."
        }
      ]}
      columns={[
        {
          key: "firstName",
          label: "First name",
          render: d => (
            <Link className="table-link" to={`/drivers/${d.id}`}>
              {d.firstName}
            </Link>
          )
        },
        {
          key: "lastName",
          label: "Last name"
        },
        {
          key: "licenceNumber",
          label: "Licence number"
        },
        {
          key: "bus",
          label: "Bus",
          render: d => d.bus ? d.bus.busNumber : "-"
        },
        {
          key: "routes",
          label: "Routes",
          render: d =>
            (d.routes || []).map(r => r.name).join(", ") || "-"
        }
      ]}
      getAll={getAllDrivers}
      create={createDriver}
      update={updateDriver}
      remove={deleteDriver}
      initialForm={{
        firstName: "",
        lastName: "",
        licenceNumber: ""
      }}
    />
  );
}
