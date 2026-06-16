import { useContext } from "react";
import { PatientContext } from "../context/PatientContext";

function Dashboard() {
  const patient = useContext(PatientContext);

  return (
    <div className="section">
      <h2>Patient Information</h2>

      <p>
        <strong>Name:</strong> {patient.name}
      </p>

      <p>
        <strong>Email:</strong> {patient.email}
      </p>
    </div>
  );
}

export default Dashboard;