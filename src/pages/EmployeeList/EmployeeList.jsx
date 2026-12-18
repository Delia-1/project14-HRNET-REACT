// import createEmployee from "./createEmployee.module.css";
import { NavLink } from "react-router";
import "../../styles/global.css";
import EmployeeTable from "./employeeTable";

const EmployeeList = () => {
  return (
    <>
      <div>
        <h1 className="title">Current Employees</h1>
      </div>
      <div className="container">
        <NavLink to={`/`}>
          <p>Create employee</p>
        </NavLink>
      </div>
      <div className="container">
        <EmployeeTable />
      </div>
    </>
  );
};

export default EmployeeList;
