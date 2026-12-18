import { NavLink } from "react-router";
import "../../styles/global.css";
import styles from "./createEmployee.module.css";
import { useRef } from "react";
import states from "./utils/states.js";
import { getEmployees } from "./utils/sharedMethod.js";
import { Dropdown } from "@delia-1/light-react-dropdown";
import "@delia-1/light-react-dropdown/style.css";
const CreateEmployee = () => {
  const modalRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const dateOfBirth = formData.get("dateOfBirth");
    const startDate = formData.get("startDate");
    const street = formData.get("street");
    const city = formData.get("city");
    const state = formData.get("state");
    const zipCode = formData.get("zipCode");
    const department = formData.get("department");

    const savedEmployees = getEmployees();
    const date = Date.now();
    const newEmployee = {
      id: date,
      firstName: firstName,
      lastName: lastName,
      dateOfBirth: dateOfBirth,
      startDate: startDate,
      street: street,
      city: city,
      state: state,
      zipCode: zipCode,
      department: department,
    };

    const updatedEmployees = [...savedEmployees, newEmployee];

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    modalRef.current.showModal();
    form.reset();
  };

  const stateOptions = states.map((state) => ({
    label: state.name,
    value: state.abbreviation,
  }));
  const departmentOptions = [
    "Sales",
    "Marketing",
    "Engineering",
    "Human Ressources",
    "Legal",
  ];

  return (
    <>
      <div>
        {/* //memoizazion */}
        <h1 className="title">HRnet</h1>
      </div>
      <div className="container">
        <NavLink to={`/employee-list`}>
          <p>See employees</p>
        </NavLink>
        <h2>Create Employee</h2>
        <form className="container" onSubmit={handleSubmit}>
          <label htmlFor="firstName" className={styles.label}>
            First Name
          </label>
          <input type="text" name="firstName" required />

          <label htmlFor="lastName" className={styles.label}>
            Last Name
          </label>
          <input type="text" name="lastName" required />

          <label htmlFor="dateOfBirth" className={styles.label}>
            Date of birth
          </label>
          <input type="date" name="dateOfBirth" required />

          <label htmlFor="startDate" className={styles.label}>
            Start Date
          </label>
          <input type="date" name="startDate" required />

          <fieldset className={styles.address}>
            <legend>Address</legend>

            <label htmlFor="street">Street</label>
            <input name="street" type="text" required />

            <label htmlFor="city">City</label>
            <input name="city" type="text" required />
            <Dropdown
              label="State"
              options={stateOptions}
              name="state"
              customSelectLabel="Select your state"
              required
              styles={{
                gap: "10px",
              }}
            />

            <label htmlFor="zipCode">Zip Code</label>
            <input name="zipCode" type="number" required />
          </fieldset>
          <Dropdown
            label="Department"
            name="department"
            options={departmentOptions}
            customSelectLabel="Select your state"
            styles={{ gap: "10px" }}
          />

          <button type="submit">Save</button>
        </form>

        <dialog className={styles.modal} ref={modalRef}>
          <div className={styles.modalContent}>Employee Created</div>
          <form method="dialog">
            <button className={styles.modalCloseBtn} type="button">
              X
            </button>
          </form>
        </dialog>
      </div>
    </>
  );
};

export default CreateEmployee;
