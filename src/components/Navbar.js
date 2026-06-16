import { useContext } from "react";
import { PatientContext } from "../context/PatientContext";

function Navbar() {
  const patient = useContext(PatientContext);

  return (
    <div className="navbar">
      <h2>Patient Tracker</h2>
      <p>Welcome {patient.name}</p>
      <hr />
    </div>
  );
}

export default Navbar;