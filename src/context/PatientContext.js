import { createContext } from "react";

export const PatientContext = createContext(null);

export function PatientProvider({ children }) {
  const patient = {
    name: "John Doe",
    email: "patient@test.com",
  };

  return (
    <PatientContext.Provider value={patient}>
      {children}
    </PatientContext.Provider>
  );
}