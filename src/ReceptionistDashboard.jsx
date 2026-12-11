import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Clock,
  Bell,
  Search,
  CheckCircle,
  XCircle,
  LogOut,
  Phone,
  Activity,
  UserRound,
  ArrowLeft
} from "lucide-react";

import "./ReceptionistDashboard.css";

import {
  getAppointments,
  saveAppointments,
  updateAppointmentStatus,
  subscribeToAppointments
} from "./appointmentStorage.js";

import WaitingList from "./WaitingList.jsx";

function ReceptionistDashboard({ onLogout }) {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [appointments, setAppointments] = useState(() => {
    const saved = getAppointments();

    return saved.length > 0
      ? saved
      : [
          {
            id: 101,
            patient: "Ananya Rao",
            patientName: "Ananya Rao",
            patientId: "PAT002",
            doctor: "Dr. Ananya Sharma",
            department: "Cardiology",
            date: "10 Dec 2026",
            time: "10:30 AM",
            status: "Pending"
          },
          {
            id: 102,
            patient: "Rahul Kumar",
            patientName: "Rahul Kumar",
            patientId: "PAT003",
            doctor: "Dr. Rahul Kumar",
            department: "General Medicine",
            date: "10 Dec 2026",
            time: "11:30 AM",
            status: "Confirmed"
          }
        ];
  });

  // Keep appointment data synchronized in this browser demo.
  useEffect(() => {
    let currentAppointments = getAppointments();

    if (currentAppointments.length === 0 && appointments.length > 0) {
      saveAppointments(appointments);
      currentAppointments = getAppointments();
    }

    setAppointments(currentAppointments);

    const unsubscribe = subscribeToAppointments((updatedAppointments) => {
      setAppointments(updatedAppointments);
    });

    return unsubscribe;
  }, []);

  const handleStatus = (id, newStatus) => {
    const updatedAppointments = updateAppointmentStatus(id, newStatus);
    setAppointments(updatedAppointments);
  };

  const getPatientName = (appointment) =>
    appointment.patientName || appointment.patient || "Patient";

  const pendingCount = appointments.filter(
    (item) => item.status === "Pending"
  ).length;

  const confirmedCount = appointments.filter(
    (item) => item.status === "Confirmed"
  ).length;

  const rejectedCount = appointments.filter(
    (item) => item.status === "Rejected"
  ).length;

  const uniquePatients = useMemo(() => {
    const patientMap = new Map();

    appointments.forEach((appointment) => {
      const key =
        appointment.patientId ||
        getPatientName(appointment).toLowerCase();

      if (!patientMap.has(key)) {
        patientMap.set(key, {
          id: key,
          name: getPatientName(appointment),
          patientId: appointment.patientId || "ID unavailable",
          appointments: 0,
          latestStatus: appointment.status || "Pending",
          doctor: appointment.doctor || "Not assigned",
          department: appointment.department || "General"
        });
      }

      const patient = patientMap.get(key);
      patient.appointments += 1;

      if (appointment.status === "Pending") {
        patient.latestStatus = "Pending";
      }
    });

    return Array.from(patientMap.values());
  }, [appointments]);

  const filteredAppointments = appointments.filter((appointment) =>
    `${getPatientName(appointment)} ${appointment.patientId || ""} ${appointment.doctor || ""} ${appointment.department || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const filteredPatients = uniquePatients.filter((patient) =>
    `${patient.name} ${patient.patientId} ${patient.doctor} ${patient.department}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Appointments", icon: CalendarDays },
    { name: "Patients", icon: Users },
    { name: "Waiting List", icon: Clock }
  ];

  return (
    <div className="reception-layout">

      {/* SIDEBAR */}

      <aside className="reception-sidebar">

        <div className="reception-brand">
          <span className="reception-brand-icon">✚</span>
          <div>
            <h2>Voice Peer</h2>
            <p>Hospital Reception</p>
          </div>
        </div>

        <div className="reception-profile">
          <div className="reception-avatar">R</div>
          <div>
            <h3>Receptionist</h3>
            <p>REC001</p>
          </div>
        </div>

        <p className="reception-menu-label">MAIN MENU</p>

        <nav className="reception-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={activeMenu === item.name ? "active" : ""}
                onClick={() => {
                  setActiveMenu(item.name);
                  setSearchTerm("");
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="reception-sidebar-bottom">
          <div className="reception-online">
            <span></span>
            Demo dashboard active
          </div>

          <button className="reception-logout" onClick={onLogout}>
            <LogOut size={19} />
            Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="reception-main">

        <header className="reception-topbar">
          <div>
            <p className="reception-date">
              HOSPITAL MANAGEMENT SYSTEM
            </p>
            <h2>{activeMenu}</h2>
          </div>

          <div className="reception-top-actions">
            <button
              className="reception-notification"
              onClick={() => setActiveMenu("Appointments")}
            >
              <Bell size={20} />
              {pendingCount > 0 && <span></span>}
            </button>

            <div className="reception-top-user">
              <div className="reception-avatar small">R</div>
              <div>
                <h4>Receptionist</h4>
                <p>Hospital Staff</p>
              </div>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}

        {activeMenu === "Dashboard" && (
          <>
            <section className="reception-welcome">
              <div>
                <p>RECEPTION CONTROL CENTER</p>
                <h1>Good morning! 👋</h1>
                <span>
                  Manage appointments and assist patients efficiently.
                </span>
              </div>

              <div className="reception-welcome-icon">🏥</div>
            </section>

            <section className="reception-stats">

              <div className="reception-stat-card">
                <div className="stat-icon blue">
                  <CalendarDays size={22} />
                </div>
                <p>Total Appointments</p>
                <h2>{appointments.length}</h2>
                <span>All appointment requests</span>
              </div>

              <div className="reception-stat-card">
                <div className="stat-icon orange">
                  <Clock size={22} />
                </div>
                <p>Pending Requests</p>
                <h2>{pendingCount}</h2>
                <span>Need your attention</span>
              </div>

              <div className="reception-stat-card">
                <div className="stat-icon green">
                  <CheckCircle size={22} />
                </div>
                <p>Confirmed</p>
                <h2>{confirmedCount}</h2>
                <span>Approved appointments</span>
              </div>

              <div className="reception-stat-card">
                <div className="stat-icon purple">
                  <Users size={22} />
                </div>
                <p>Total Patients</p>
                <h2>{uniquePatients.length}</h2>
                <span>Unique demo patients</span>
              </div>

            </section>

            <section className="reception-appointments">

              <div className="reception-section-heading">
                <div>
                  <h2>Appointment Requests</h2>
                  <p>Review and manage patient appointments</p>
                </div>

                <button
                  className="reception-view-all"
                  onClick={() => setActiveMenu("Appointments")}
                >
                  View all →
                </button>
              </div>

              <AppointmentTable
                appointments={filteredAppointments.slice(0, 5)}
                getPatientName={getPatientName}
                onStatusChange={handleStatus}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />

            </section>

            <section className="reception-bottom-grid">

              <div className="reception-info-card">
                <div className="info-card-icon">
                  <Activity size={21} />
                </div>
                <div>
                  <h3>Reception Overview</h3>
                  <p>
                    Review pending requests and update appointment statuses
                    from this dashboard.
                  </p>
                </div>
              </div>

              <div className="reception-info-card">
                <div className="info-card-icon emergency-icon">
                  <Phone size={21} />
                </div>
                <div>
                  <h3>Emergency Support</h3>
                  <p>
                    For medical emergencies, direct patients to emergency
                    services. Call 108 in India.
                  </p>
                </div>
              </div>

            </section>
          </>
        )}

        {/* APPOINTMENTS */}

        {activeMenu === "Appointments" && (
          <section className="reception-appointments">

            <div className="reception-section-heading">
              <div>
                <h2>All Appointments</h2>
                <p>Review, confirm or reject patient requests.</p>
              </div>
            </div>

            <div className="reception-stats compact-stats">
              <div className="reception-stat-card">
                <p>Total</p>
                <h2>{appointments.length}</h2>
              </div>
              <div className="reception-stat-card">
                <p>Pending</p>
                <h2>{pendingCount}</h2>
              </div>
              <div className="reception-stat-card">
                <p>Confirmed</p>
                <h2>{confirmedCount}</h2>
              </div>
              <div className="reception-stat-card">
                <p>Rejected</p>
                <h2>{rejectedCount}</h2>
              </div>
            </div>

            <AppointmentTable
              appointments={filteredAppointments}
              getPatientName={getPatientName}
              onStatusChange={handleStatus}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

          </section>
        )}

        {/* PATIENT MANAGEMENT */}

        {activeMenu === "Patients" && (
          <section className="reception-appointments">

            <div className="reception-section-heading">
              <div>
                <h2>Patient Management</h2>
                <p>Patients identified from appointment requests.</p>
              </div>

              <div className="patients-total-badge">
                <Users size={17} />
                {uniquePatients.length} Patients
              </div>
            </div>

            <div className="reception-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search patient name, ID or doctor..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <div className="reception-patient-grid">

              {filteredPatients.map((patient) => (
                <div className="reception-patient-card" key={patient.id}>

                  <div className="reception-patient-card-top">
                    <div className="reception-patient-avatar">
                      <UserRound size={23} />
                    </div>

                    <span
                      className={`appointment-status ${patient.latestStatus.toLowerCase()}`}
                    >
                      {patient.latestStatus}
                    </span>
                  </div>

                  <h3>{patient.name}</h3>
                  <p className="reception-patient-id">
                    {patient.patientId}
                  </p>

                  <div className="reception-patient-detail">
                    <span>Doctor</span>
                    <strong>{patient.doctor}</strong>
                  </div>

                  <div className="reception-patient-detail">
                    <span>Department</span>
                    <strong>{patient.department}</strong>
                  </div>

                  <div className="reception-patient-detail">
                    <span>Appointments</span>
                    <strong>{patient.appointments}</strong>
                  </div>

                </div>
              ))}

              {filteredPatients.length === 0 && (
                <div className="reception-patient-empty">
                  <Users size={35} />
                  <h3>No patients found</h3>
                  <p>Patient records will appear when appointments are booked.</p>
                </div>
              )}

            </div>

            <p className="reception-demo-disclaimer">
              Demo patient list generated from appointment records. Full
              patient profiles and medical records require backend integration.
            </p>

          </section>
        )}

        {/* WAITING LIST */}

        {activeMenu === "Waiting List" && (
          <section className="reception-waiting-section">
            <div className="reception-section-heading">
              <div>
                <h2>Waiting List Management</h2>
                <p>Review and manage patients waiting for appointment confirmation.</p>
              </div>
            </div>

            <WaitingList />
          </section>
        )}

        <footer className="reception-footer">
          Voice Peer · Intelligent Healthcare Reception
          <span>Frontend demo · Sample data only</span>
        </footer>

      </main>
    </div>
  );
}

// Reusable appointment table

function AppointmentTable({
  appointments,
  getPatientName,
  onStatusChange,
  searchTerm,
  setSearchTerm
}) {
  return (
    <>
      <div className="reception-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search patient, ID or doctor..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="reception-table-wrapper">
        <table className="reception-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor / Department</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>
                  <div className="patient-cell">
                    <div className="patient-avatar">
                      {getPatientName(appointment).charAt(0)}
                    </div>
                    <div>
                      <strong>{getPatientName(appointment)}</strong>
                      <span>{appointment.patientId || "Demo patient"}</span>
                    </div>
                  </div>
                </td>

                <td>
                  <strong>{appointment.doctor || "Not assigned"}</strong>
                  <span className="table-subtext">
                    {appointment.department || "General"}
                  </span>
                </td>

                <td>
                  <strong>{appointment.date || "Not specified"}</strong>
                  <span className="table-subtext">
                    {appointment.time || "Not specified"}
                  </span>
                </td>

                <td>
                  <span
                    className={`appointment-status ${
                      (appointment.status || "Pending").toLowerCase()
                    }`}
                  >
                    {appointment.status || "Pending"}
                  </span>
                </td>

                <td>
                  {appointment.status === "Pending" ? (
                    <div className="reception-action-buttons">
                      <button
                        className="approve-btn"
                        title="Confirm appointment"
                        onClick={() =>
                          onStatusChange(appointment.id, "Confirmed")
                        }
                      >
                        <CheckCircle size={17} />
                      </button>

                      <button
                        className="reject-btn"
                        title="Reject appointment"
                        onClick={() =>
                          onStatusChange(appointment.id, "Rejected")
                        }
                      >
                        <XCircle size={17} />
                      </button>
                    </div>
                  ) : (
                    <span className="action-completed">Updated</span>
                  )}
                </td>
              </tr>
            ))}

            {appointments.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-table">
                  {searchTerm
                    ? "No matching appointments found."
                    : "No appointments available."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ReceptionistDashboard;