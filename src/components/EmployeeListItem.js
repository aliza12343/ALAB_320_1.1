import React from "react";

export default function EmployeeListItem({ employee, selected }) {
  return (
    <article className={`employee-item ${selected ? "selected" : ""}`}>
      <div className="avatar">{employee.avatar}</div>
      <div>
        <p className="employee-name">{employee.name}</p>
        <p className="employee-title">{employee.title}</p>
      </div>
    </article>
  );
}
