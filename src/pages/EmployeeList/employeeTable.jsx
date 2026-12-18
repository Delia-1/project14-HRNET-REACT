import { getEmployees } from "../CreateEmployee/utils/sharedMethod";
import DataTable from "react-data-table-component";
import { useState } from "react";

const EmployeeTable = () => {
  const employees = getEmployees();

  const employeeFields = [
    { key: "firstName", label: "First Name", sortable: true },
    { key: "lastName", label: "Last Name", sortable: true },
    { key: "startDate", label: "Start Date", sortable: false },
    { key: "department", label: "Department", sortable: true },
    { key: "dateOfBirth", label: "Date of Birth", sortable: true },
    { key: "street", label: "Street", sortable: true },
    { key: "city", label: "City", sortable: true },
    { key: "state", label: "State", sortable: true },
    { key: "zipCode", label: "Zip Code", sortable: true },
  ];

  const columns = employeeFields.map((field) => ({
    name: field.label,
    selector: (row) => row[field.key],
    sortable: field.sortable,
  }));

  const [search, setSearch] = useState("");
  const filteredEmployees = employees.filter((employee) =>
    Object.values(employee).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase()),
    ),
  );

  return (
    <>
      <input
        type="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <DataTable columns={columns} data={filteredEmployees} pagination />
    </>
  );
};

export default EmployeeTable;
