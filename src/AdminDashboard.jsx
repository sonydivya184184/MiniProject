import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Building2,
  CalendarDays,
  Bell,
  Settings as SettingsIcon,
  FileBarChart,
  LogOut,
  Plus,
  Activity,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";

import DoctorManagement from "./DoctorManagement";
import DepartmentManagement from "./DepartmentManagement";
import Reports from "./Reports";
import Notifications from "./Notifications";
import Settings from "./Settings";

import {
  getAppointments,
  updateAppointmentStatus,
  subscribeToAppointments
} from "./appointmentStorage";

import "./AdminDashboard.css";

function AdminDashboard({ onLogout }) {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    setAppointments(getAppointments());

    const unsubscribe = subscribeToAppointments((updatedAppointments) => {
      setAppointments(updatedAppointments);
    });

    return unsubscribe;
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Doctors", icon: Stethoscope },
    { name: "Departments", icon: Building2 },
    { name: "Appointments", icon: CalendarDays },
    { name: "Reports", icon: FileBarChart },
    { name: "Notifications", icon: Bell },
    { name: "Settings", icon: SettingsIcon }
  ];

  const pendingAppointments = appointments.filter(
    (item) => item.status === "Pending"
  );

  const confirmedAppointments = appointments.filter(
    (item) => item.status === "Confirmed"
  );

  const handleAppointmentStatus = (id, status) => {
    updateAppointmentStatus(id, status);
    setAppointments(getAppointments());
  };

  const openSection = (section) => {
    setActiveMenu(section);
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <div className="admin-brand-icon">✚</div>

          <div>
            <h2>Voice Peer</h2>
            <p>Hospital Administration</p>
          </div>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>

          <div>
            <h3>Hospital Admin</h3>
            <p>ADM001</p>
          </div>
        </div>

        <p className="admin-menu-label">MANAGEMENT</p>

        <nav className="admin-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={activeMenu === item.name ? "active" : ""}
                onClick={() => setActiveMenu(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">

          <div className="admin-system-status">
            <span></span>
            Demo system active
          </div>

          <button className="admin-logout" onClick={onLogout}>
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="admin-topbar">

          <div>
            <p className="admin-date">
              HOSPITAL MANAGEMENT SYSTEM
            </p>
            <h2>{activeMenu}</h2>
          </div>

          <div className="admin-top-actions">

            <button
              className="admin-bell"
              onClick={() => setActiveMenu("Notifications")}
            >
              <Bell size={20} />
              {pendingAppointments.length > 0 && <span></span>}
            </button>

            <div className="admin-top-profile">
              <div className="admin-avatar small">A</div>

              <div>
                <h4>Hospital Admin</h4>
                <p>Administrator</p>
              </div>
            </div>

          </div>

        </header>

        {/* DASHBOARD */}

        {activeMenu === "Dashboard" && (
          <>

            <section className="admin-welcome">

              <div>
                <p>ADMINISTRATION OVERVIEW</p>
                <h1>Welcome, Administrator! 👋</h1>
                <span>
                  Manage hospital operations from one place.
                </span>
              </div>

              <div className="admin-welcome-icon">🏥</div>

            </section>

            <section className="admin-stats">

              <div className="admin-stat-card">
                <div className="admin-stat-icon blue">
                  <Users size={22} />
                </div>

                <p>Total Patients</p>
                <h2>1,248</h2>
                <span>Demo statistics</span>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon green">
                  <Stethoscope size={22} />
                </div>

                <p>Total Doctors</p>
                <h2>4</h2>
                <span>Sample doctor records</span>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon purple">
                  <CalendarDays size={22} />
                </div>

                <p>Total Appointments</p>
                <h2>{appointments.length}</h2>
                <span>Browser demo records</span>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon orange">
                  <Clock size={22} />
                </div>

                <p>Pending Appointments</p>
                <h2>{pendingAppointments.length}</h2>
                <span>Awaiting confirmation</span>
              </div>

            </section>

            <section className="admin-overview-grid">

              <div className="admin-panel">

                <div className="admin-panel-heading">
                  <div>
                    <h2>Appointment Overview</h2>
                    <p>Current appointment status</p>
                  </div>

                  <Activity size={21} />
                </div>

                <div className="admin-overview-item">
                  <span>Total Appointments</span>
                  <strong>{appointments.length}</strong>
                </div>

                <div className="admin-overview-item">
                  <span>Confirmed Appointments</span>
                  <strong>{confirmedAppointments.length}</strong>
                </div>

                <div className="admin-overview-item">
                  <span>Pending Appointments</span>
                  <strong>{pendingAppointments.length}</strong>
                </div>

                <div className="admin-overview-item">
                  <span>Rejected Appointments</span>
                  <strong>
                    {appointments.filter(
                      (item) => item.status === "Rejected"
                    ).length}
                  </strong>
                </div>

              </div>

              <div className="admin-panel">

                <div className="admin-panel-heading">
                  <div>
                    <h2>Quick Actions</h2>
                    <p>Frequently used management tools</p>
                  </div>
                </div>

                <button
                  className="admin-quick-action"
                  onClick={() => openSection("Doctors")}
                >
                  <Plus size={18} />
                  Manage Doctors
                </button>

                <button
                  className="admin-quick-action"
                  onClick={() => openSection("Departments")}
                >
                  <Building2 size={18} />
                  Manage Departments
                </button>

                <button
                  className="admin-quick-action"
                  onClick={() => openSection("Reports")}
                >
                  <FileBarChart size={18} />
                  View Reports
                </button>

                <button
                  className="admin-quick-action"
                  onClick={() => openSection("Settings")}
                >
                  <SettingsIcon size={18} />
                  System Settings
                </button>

              </div>

            </section>

          </>
        )}

        {/* DOCTOR MANAGEMENT */}

        {activeMenu === "Doctors" && (
          <DoctorManagement />
        )}

        {/* DEPARTMENT MANAGEMENT */}

        {activeMenu === "Departments" && (
          <DepartmentManagement />
        )}

        {/* APPOINTMENT MANAGEMENT */}

        {activeMenu === "Appointments" && (

          <section className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <h2>Appointment Management</h2>
                <p>Monitor patient appointment requests.</p>
              </div>

              <CalendarDays size={22} />
            </div>

            <div className="admin-appointment-summary">

              <div>
                <span>Total</span>
                <strong>{appointments.length}</strong>
              </div>

              <div>
                <span>Pending</span>
                <strong>{pendingAppointments.length}</strong>
              </div>

              <div>
                <span>Confirmed</span>
                <strong>{confirmedAppointments.length}</strong>
              </div>

            </div>

            <div className="admin-appointment-list">

              {appointments.length === 0 ? (

                <div className="admin-empty">
                  <CalendarDays size={35} />
                  <h3>No Appointments Yet</h3>
                  <p>Patient appointment requests will appear here.</p>
                </div>

              ) : (

                appointments.map((appointment) => (

                  <div
                    className="admin-appointment-row"
                    key={appointment.id}
                  >

                    <div className="admin-appointment-patient">
                      <div className="admin-doctor-avatar">
                        <Users size={20} />
                      </div>

                      <div>
                        <h3>
                          {appointment.patientName || "Demo Patient"}
                        </h3>

                        <p>
                          {appointment.patientId || "Patient ID unavailable"}
                        </p>
                      </div>
                    </div>

                    <div className="admin-appointment-details">
                      <strong>
                        {appointment.doctor || "Doctor not specified"}
                      </strong>

                      <p>
                        {appointment.department || "Department not specified"}
                      </p>
                    </div>

                    <div className="admin-appointment-date">
                      <strong>{appointment.date || "Date unavailable"}</strong>
                      <p>{appointment.time || "Time unavailable"}</p>
                    </div>

                    <span
                      className={`admin-appointment-status ${
                        (appointment.status || "Pending").toLowerCase()
                      }`}
                    >
                      {appointment.status || "Pending"}
                    </span>

                    {appointment.status === "Pending" && (

                      <div className="admin-appointment-actions">

                        <button
                          title="Confirm appointment"
                          onClick={() =>
                            handleAppointmentStatus(
                              appointment.id,
                              "Confirmed"
                            )
                          }
                        >
                          <CheckCircle size={18} />
                        </button>

                        <button
                          title="Reject appointment"
                          onClick={() =>
                            handleAppointmentStatus(
                              appointment.id,
                              "Rejected"
                            )
                          }
                        >
                          <XCircle size={18} />
                        </button>

                      </div>

                    )}

                  </div>

                ))

              )}

            </div>

          </section>

        )}

        {/* REPORTS */}

        {activeMenu === "Reports" && (
          <Reports />
        )}

        {/* NOTIFICATIONS */}

        {activeMenu === "Notifications" && (
          <Notifications />
        )}

        {/* SETTINGS */}

        {activeMenu === "Settings" && (
          <Settings />
        )}

        <footer className="admin-footer">
          Voice Peer · Hospital Administration
          <span>Frontend demo · Sample data only</span>
        </footer>

      </main>

    </div>
  );
}

export default AdminDashboard;