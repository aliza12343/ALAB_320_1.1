import React from "react";
import Header from "./Header";

export default function EmployeePage() {
  return (
    <section className="panel">
      <Header title="Employee" showBack />
      <div className="detail-card">
        <div className="profile-row">
          <div className="avatar large">JT</div>
          <div>
            <p className="profile-name">Julie Taylor</p>
            <p className="profile-title">VP of Marketing</p>
          </div>
        </div>

        <div className="contact-row">
          <div>
            <p className="contact-label">Call Office</p>
            <p className="contact-value">781-000-0002</p>
          </div>
          <span className="chevron">&#8250;</span>
        </div>

        <div className="contact-row">
          <div>
            <p className="contact-label">Call Mobile</p>
            <p className="contact-value">617-000-0002</p>
          </div>
          <span className="chevron">&#8250;</span>
        </div>

        <div className="contact-row">
          <div>
            <p className="contact-label">SMS</p>
            <p className="contact-value">617-000-0002</p>
          </div>
          <span className="chevron">&#8250;</span>
        </div>

        <div className="contact-row">
          <div>
            <p className="contact-label">Email</p>
            <p className="contact-value">jtaylor@fakemail.com</p>
          </div>
          <span className="chevron">&#8250;</span>
        </div>
      </div>
    </section>
  );
}
