import { useEffect, useState } from "react";
import axios from "axios";

function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    console.log("API Called");

    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setPatients(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div>
      <h2>Patient List (API Data)</h2>

      {patients.map((patient) => (
        <div className="patient-card" key={patient.id}>
          <p><strong>{patient.name}</strong></p>
          <p>{patient.email}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default PatientList;