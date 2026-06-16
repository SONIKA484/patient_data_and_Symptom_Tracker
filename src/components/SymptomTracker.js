import { useEffect, useRef, useState } from "react";

function SymptomTracker() {
  const symptomRef = useRef(null);
  const [symptoms, setSymptoms] = useState([]);

  useEffect(() => {
    symptomRef.current.focus();
  }, []);

  const addSymptom = () => {
    const symptom = symptomRef.current.value;

    if (symptom.trim() === "") return;

    setSymptoms([...symptoms, symptom]);

    symptomRef.current.value = "";
    symptomRef.current.focus();
  };

  return (
    <div>
      <h2>Symptom Tracker</h2>

      <input
        type="text"
        ref={symptomRef}
        placeholder="Enter symptom"
      />

      <button onClick={addSymptom}>
        Add Symptom
      </button>

      <h3>Symptoms List</h3>

      <ul>
        {symptoms.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SymptomTracker;