import { useState } from "react";

function App() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [date, setDate] = useState("");

  function handleAdd() {
    console.log("Company:", company);
    console.log("Role:", role);
    console.log("Date:", date);
  }

  return (
    <div>
      <h1>Job Application Tracker</h1>

      <div>
        <input
          type="text"
          placeholder="Enter company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div>
        <input
          type="text"
          placeholder="Enter role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      </div>

      <div>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default App;
