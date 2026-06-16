import "./App.css";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import PatientList from "./components/PatientList";
import SymptomTracker from "./components/SymptomTracker";
import RefVsState from "./components/RefVsState";

function App() {
  return (
    <div className="container">
      <Navbar />
      <Dashboard />
      <PatientList />
      <SymptomTracker />
      <RefVsState />
    </div>
  );
}

export default App;