import React from "react";
import EmployeeListItem from "./EmployeeListItem";

const employeeData = [
  { id: 1, name: "James King", title: "President and CEO", avatar: "JK" },
  { id: 2, name: "Julie Taylor", title: "VP of Marketing", avatar: "JT" },
  { id: 3, name: "Eugene Lee", title: "CFO", avatar: "EL" },
  { id: 4, name: "John Williams", title: "VP of Engineering", avatar: "JW" },
  { id: 5, name: "Ray Moore", title: "VP of Sales", avatar: "RM" },
  { id: 6, name: "Paul Jones", title: "QA Manager", avatar: "PJ" }
];

export default function EmployeeList() {
  return (
    <section className="employee-list">
      {employeeData.map((employee) => (
        <EmployeeListItem
          key={employee.id}
          employee={employee}
          selected={employee.name === "Julie Taylor"}
        />
      ))}
    </section>
  );
}
