import React, { useEffect, useState } from "react";
import {
  Clock,
  Users,
  Search,
  CheckCircle,
  XCircle,
  Bell,
  CalendarDays,
  RefreshCw
} from "lucide-react";
import {
  getAppointments,
  updateAppointmentStatus,
  subscribeToAppointments
} from "./appointmentStorage.js";
import "./WaitingList.css";

function WaitingList() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setAppointments(getAppointments());

    const unsubscribe = subscribeToAppointments((data) => {
      setAppointments(data);
    });

    return unsubscribe;
  }, []);

  const waitingPatients = appointments.filter((item) => {
    const status = (item.status || "").toLowerCase();
    return status === "pending" || status === "waiting";
  });

  const filteredPatients = waitingPatients.filter((item) => {
    const name = (item.patientName || item.patient || "").toLowerCase();
    const doctor = (item.doctor || "").toLowerCase();
    const id = (item.patientId || "").toLowerCase();
    const searchText = search.toLowerCase();

    const matchesSearch =
      name.includes(searchText) ||
      doctor.includes(searchText) ||
      id.includes(searchText);

    const matchesFilter =
      filter === "All" ||
      (item.department || "") === filter;

    return matchesSearch && matchesFilter;
  });

  const departments = [
    "All",
    ...new Set(
      waitingPatients
        .map((item) => item.department)
        .filter(Boolean)
    )
  ];

  const handleStatus = (id, status) => {
    updateAppointmentStatus(id, status);
    setAppointments(getAppointments());
  };

  return (
    <div className="waiting-page">
      <div className="waiting-header">
        <div>
          <span className="waiting-label">PATIENT MANAGEMENT</span>
          <h1>Waiting List</h1>
          <p>Monitor and manage patients waiting for appointments.</p>
        </div>

        <div className="waiting-header-icon">
          <Clock size={25} />
        </div>
      </div>

      <div className="waiting-stats">
        <div className="waiting-stat-card">
          <div className="waiting-stat-icon purple">
            <Users size={22} />
          </div>
          <div>
            <h2>{waitingPatients.length}</h2>
            <p>Waiting Patients</p>
          </div>
        </div>

        <div className="waiting-stat-card">
          <div className="waiting-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <h2>{waitingPatients.filter(
              (item) => item.status === "Pending"
            ).length}</h2>
            <p>Pending Requests</p>
          </div>
        </div>

        <div className="waiting-stat-card">
          <div className="waiting-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <h2>{appointments.filter(
              (item) => item.status === "Confirmed"
            ).length}</h2>
            <p>Confirmed</p>
          </div>
        </div>
      </div>

      <div className="waiting-content">
        <div className="waiting-toolbar">
          <div>
            <h2>Patients Queue</h2>
            <p>Review pending appointment requests.</p>
          </div>

          <button
            className="waiting-refresh"
            onClick={() => setAppointments(getAppointments())}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="waiting-filters">
          <div className="waiting-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search patient, ID or doctor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department === "All" ? "All Departments" : department}
              </option>
            ))}
          </select>
        </div>

        <div className="waiting-table-wrapper">
          <table className="waiting-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor / Department</th>
                <th>Appointment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="waiting-patient">
                      <div className="waiting-avatar">
                        {(patient.patientName || patient.patient || "P")
                          .charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>
                          {patient.patientName || patient.patient || "Patient"}
                        </strong>
                        <span>{patient.patientId || "Demo Patient"}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <strong>{patient.doctor || "Doctor not assigned"}</strong>
                    <span className="waiting-secondary">
                      {patient.department || "General"}
                    </span>
                  </td>

                  <td>
                    <div className="waiting-date">
                      <CalendarDays size={15} />
                      {patient.date || "Not specified"}
                    </div>
                    <span className="waiting-secondary">
                      {patient.time || "Time not specified"}
                    </span>
                  </td>

                  <td>
                    <span className="waiting-status">
                      {patient.status}
                    </span>
                  </td>

                  <td>
                    <div className="waiting-actions">
                      <button
                        className="waiting-approve"
                        title="Confirm appointment"
                        onClick={() =>
                          handleStatus(patient.id, "Confirmed")
                        }
                      >
                        <CheckCircle size={16} />
                      </button>

                      <button
                        className="waiting-reject"
                        title="Reject appointment"
                        onClick={() =>
                          handleStatus(patient.id, "Rejected")
                        }
                      >
                        <XCircle size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan="5">
                    <div className="waiting-empty">
                      <Bell size={32} />
                      <h3>No waiting patients</h3>
                      <p>There are no matching pending requests right now.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="waiting-footer">
          Showing {filteredPatients.length} waiting patient(s)
        </div>
      </div>
    </div>
  );
}

export default WaitingList;