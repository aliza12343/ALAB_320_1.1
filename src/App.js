import React from "react";
import Homepage from "./components/Homepage";
import EmployeePage from "./components/EmployeePage";

export default function App() {
  return (
    <main className="app-shell">
      <Homepage />
      <EmployeePage />
    </main>
  );
}
