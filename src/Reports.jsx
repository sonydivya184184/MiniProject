import React, { useEffect, useState } from "react";
import {
  BarChart3,
  CalendarDays,
  Users,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  RefreshCw,
  Activity,
  Building2
} from "lucide-react";
import {
  getAppointments,
  subscribeToAppointments
} from "./appointmentStorage.js";
import "./Reports.css";

function Reports() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    setAppointments(getAppointments());

    const unsubscribe = subscribeToAppointments((data) => {
      setAppointments(data);
    });

    return unsubscribe;
  }, []);

  const total = appointments.length;
  const confirmed = appointments.filter(
    (item) => item.status === "Confirmed"
  ).length;
  const pending = appointments.filter(
    (item) => item.status === "Pending" || item.status === "Waiting"
  ).length;
  const rejected = appointments.filter(
    (item) => item.status === "Rejected"
  ).length;

  const departments = [
    ...new Set(
      appointments.map((item) => item.department).filter(Boolean)
    )
  ];

  const departmentStats = departments.map((department) => ({
    name: department,
    count: appointments.filter(
      (item) => item.department === department
    ).length
  }));

  const maxDepartmentCount = Math.max(
    1,
    ...departmentStats.map((item) => item.count)
  );

  const monthlyNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const monthlyStats = monthlyNames.map((month, index) => ({
    month,
    count: appointments.filter((item) => {
      if (!item.date) return false;

      const date = new Date(item.date);
      return (
        !Number.isNaN(date.getTime()) &&
        date.getMonth() === index
      );
    }).length
  }));

  const maxMonthlyCount = Math.max(
    1,
    ...monthlyStats.map((item) => item.count)
  );

  const refreshReports = () => {
    setAppointments(getAppointments());
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <span className="reports-label">ADMINISTRATION</span>
          <h1>Reports & Analytics</h1>
          <p>Monitor hospital appointment activity and performance.</p>
        </div>

        <button className="reports-refresh" onClick={refreshReports}>
          <RefreshCw size={17} />
          Refresh Reports
        </button>
      </div>

      <div className="reports-summary-grid">
        <div className="reports-summary-card">
          <div className="reports-summary-icon blue">
            <CalendarDays size={22} />
          </div>
          <div>
            <h2>{total}</h2>
            <p>Total Appointments</p>
          </div>
        </div>

        <div className="reports-summary-card">
          <div className="reports-summary-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <h2>{confirmed}</h2>
            <p>Confirmed</p>
          </div>
        </div>

        <div className="reports-summary-card">
          <div className="reports-summary-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <h2>{pending}</h2>
            <p>Pending</p>
          </div>
        </div>

        <div className="reports-summary-card">
          <div className="reports-summary-icon red">
            <XCircle size={22} />
          </div>
          <div>
            <h2>{rejected}</h2>
            <p>Rejected</p>
          </div>
        </div>
      </div>

      <div className="reports-main-grid">
        <section className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Appointment Status</h2>
              <p>Current appointment distribution</p>
            </div>
            <Activity size={21} />
          </div>

          <div className="reports-status-list">
            <div className="reports-status-item">
              <div className="reports-status-info">
                <span className="status-dot green-dot"></span>
                Confirmed
                <strong>{confirmed}</strong>
              </div>
              <div className="reports-progress">
                <div
                  className="progress-fill green-fill"
                  style={{
                    width: `${total ? (confirmed / total) * 100 : 0}%`
                  }}
                />
              </div>
            </div>

            <div className="reports-status-item">
              <div className="reports-status-info">
                <span className="status-dot orange-dot"></span>
                Pending
                <strong>{pending}</strong>
              </div>
              <div className="reports-progress">
                <div
                  className="progress-fill orange-fill"
                  style={{
                    width: `${total ? (pending / total) * 100 : 0}%`
                  }}
                />
              </div>
            </div>

            <div className="reports-status-item">
              <div className="reports-status-info">
                <span className="status-dot red-dot"></span>
                Rejected
                <strong>{rejected}</strong>
              </div>
              <div className="reports-progress">
                <div
                  className="progress-fill red-fill"
                  style={{
                    width: `${total ? (rejected / total) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
          </div>

          <div className="reports-total-box">
            <span>Total appointment records</span>
            <strong>{total}</strong>
          </div>
        </section>

        <section className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Department Overview</h2>
              <p>Appointments by department</p>
            </div>
            <Building2 size={21} />
          </div>

          {departmentStats.length > 0 ? (
            <div className="reports-department-list">
              {departmentStats.map((department) => (
                <div
                  className="reports-department-item"
                  key={department.name}
                >
                  <div className="reports-department-info">
                    <span>{department.name}</span>
                    <strong>{department.count}</strong>
                  </div>

                  <div className="reports-progress">
                    <div
                      className="progress-fill blue-fill"
                      style={{
                        width: `${
                          (department.count / maxDepartmentCount) * 100
                        }%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reports-empty">
              <Building2 size={30} />
              <p>No department appointment data available.</p>
            </div>
          )}
        </section>
      </div>

      <section className="reports-panel reports-monthly-panel">
        <div className="reports-panel-heading">
          <div>
            <h2>Monthly Appointment Overview</h2>
            <p>Appointments grouped by month from available date records</p>
          </div>
          <BarChart3 size={22} />
        </div>

        <div className="reports-chart">
          {monthlyStats.map((item) => (
            <div className="reports-chart-column" key={item.month}>
              <strong>{item.count}</strong>
              <div className="reports-chart-bar-area">
                <div
                  className="reports-chart-bar"
                  style={{
                    height: `${Math.max(
                      item.count > 0 ? 8 : 2,
                      (item.count / maxMonthlyCount) * 100
                    )}%`
                  }}
                />
              </div>
              <span>{item.month}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="reports-insight">
        <div className="reports-insight-icon">
          <TrendingUp size={23} />
        </div>
        <div>
          <h3>Appointment Summary</h3>
          <p>
            There are currently {total} appointment records,
            including {confirmed} confirmed and {pending} pending requests.
            These figures update when appointment data changes.
          </p>
        </div>
      </section>

      <div className="reports-note">
        <Users size={16} />
        <span>
          Frontend demo report. Statistics are calculated from appointments
          stored in this browser and are not official hospital records.
        </span>
      </div>
    </div>
  );
}

export default Reports;