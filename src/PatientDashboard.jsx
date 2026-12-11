import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Stethoscope,
  Mic,
  Clock,
  Bell,
  UserRound,
  Languages,
  HeartPulse,
  Search,
  Menu,
  X,
  LogOut,
  ArrowRight,
  Phone,
  ShieldCheck,
  MessageCircle,
  Activity,
  Building2,
  ChevronRight,
  ClipboardList,
  AlertTriangle
} from "lucide-react";

import "./PatientDashboard.css";

import AppointmentBooking from "./AppointmentBooking.jsx";
import DoctorDetails from "./DoctorDetails.jsx";
import VoiceAssistant from "./VoiceAssistant.jsx";
import PatientProfile from "./PatientProfile.jsx";
import Notifications from "./Notifications.jsx";
import HospitalInformation from "./HospitalInformation.jsx";
import LanguageSelector from "./LanguageSelector.jsx";
import EmergencySupport from "./EmergencySupport.jsx";

import {
  getAppointments,
  addAppointment,
  subscribeToAppointments
} from "./appointmentStorage.js";

function PatientDashboard({ onLogout, userId }) {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [appointments, setAppointments] = useState(() => {
    const savedAppointments = getAppointments();

    if (savedAppointments.length > 0) {
      return savedAppointments;
    }

    const demoAppointments = [
      {
        id: 1,
        patientId: "PAT001",
        patientName: "Patient",
        doctor: "Dr. Ananya Sharma",
        department: "Cardiology",
        date: "12 Dec 2026",
        time: "10:30 AM",
        status: "Confirmed"
      },
      {
        id: 2,
        patientId: "PAT001",
        patientName: "Patient",
        doctor: "Dr. Rahul Kumar",
        department: "General Medicine",
        date: "15 Dec 2026",
        time: "11:00 AM",
        status: "Pending"
      }
    ];

    demoAppointments.forEach((appointment) => {
      addAppointment(appointment);
    });

    return getAppointments();
  });

  useEffect(() => {
    const unsubscribe = subscribeToAppointments((updatedAppointments) => {
      setAppointments(updatedAppointments);
    });

    setAppointments(getAppointments());

    return unsubscribe;
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Find Doctors", icon: Stethoscope },
    { name: "Book Appointment", icon: CalendarDays },
    { name: "Appointments", icon: ClipboardList },
    { name: "Waiting List", icon: Clock },
    { name: "Voice Assistant", icon: Mic },
    { name: "Notifications", icon: Bell },
    { name: "Hospital Information", icon: Building2 },
    { name: "Language Settings", icon: Languages },
    { name: "Emergency Support", icon: AlertTriangle },
    { name: "Patient Profile", icon: UserRound }
  ];

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
    setSidebarOpen(false);
  };

  const handleAppointmentSubmit = (newAppointment) => {
    const appointmentWithDetails = {
      ...newAppointment,
      id: newAppointment.id || Date.now(),
      patientId: userId || "PAT001",
      patientName: newAppointment.patientName || "Patient",
      status: "Pending"
    };

    addAppointment(appointmentWithDetails);

    setAppointments(getAppointments());
    setActiveMenu("Appointments");
  };

  const totalAppointments = appointments.length;

  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === "Confirmed"
  ).length;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const filteredAppointments = appointments.filter((appointment) => {
    const search = searchQuery.toLowerCase();

    return (
      appointment.doctor?.toLowerCase().includes(search) ||
      appointment.department?.toLowerCase().includes(search) ||
      appointment.status?.toLowerCase().includes(search)
    );
  });

  const renderDashboardHome = () => (
    <>
      <div className="patient-welcome">
        <div>
          <span className="patient-greeting">WELCOME BACK</span>
          <h1>Hello, {userId || "Patient"}! 👋</h1>
          <p>
            Your health matters. Manage your healthcare with Voice Peer.
          </p>
        </div>

        <div className="patient-date">
          <CalendarDays size={18} />
          <span>
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            })}
          </span>
        </div>
      </div>

      <div className="patient-stats-grid">
        <div className="patient-stat-card">
          <div className="patient-stat-icon blue">
            <CalendarDays />
          </div>
          <div>
            <span>Total Appointments</span>
            <h2>{totalAppointments}</h2>
          </div>
        </div>

        <div className="patient-stat-card">
          <div className="patient-stat-icon green">
            <ShieldCheck />
          </div>
          <div>
            <span>Confirmed</span>
            <h2>{confirmedAppointments}</h2>
          </div>
        </div>

        <div className="patient-stat-card">
          <div className="patient-stat-icon orange">
            <Clock />
          </div>
          <div>
            <span>Pending Requests</span>
            <h2>{pendingAppointments}</h2>
          </div>
        </div>
      </div>

      <div className="patient-voice-card">
        <div className="patient-voice-content">
          <span className="patient-ai-label">
            <Activity size={15} /> YOUR AI HEALTHCARE ASSISTANT
          </span>

          <h2>How can I help you today?</h2>

          <p>
            Talk to Voice Peer in Kannada or English.
            Ask about doctors, appointments and hospital services.
          </p>

          <button
            className="patient-primary-btn"
            onClick={() => handleMenuClick("Voice Assistant")}
          >
            <Mic size={18} />
            Talk to Voice Assistant
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="patient-voice-illustration">
          <div className="patient-voice-circle">
            <Mic size={43} />
          </div>
          <span>Voice Peer AI</span>
        </div>
      </div>

      <div className="patient-quick-section">
        <div className="patient-section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Access your healthcare services quickly.</p>
          </div>
        </div>

        <div className="patient-quick-grid">
          <button
            className="patient-quick-card"
            onClick={() => handleMenuClick("Book Appointment")}
          >
            <CalendarDays />
            <h3>Book Appointment</h3>
            <p>Request a doctor consultation.</p>
            <ArrowRight />
          </button>

          <button
            className="patient-quick-card"
            onClick={() => handleMenuClick("Find Doctors")}
          >
            <Stethoscope />
            <h3>Find Doctors</h3>
            <p>Explore doctors and departments.</p>
            <ArrowRight />
          </button>

          <button
            className="patient-quick-card"
            onClick={() => handleMenuClick("Hospital Information")}
          >
            <Building2 />
            <h3>Hospital Information</h3>
            <p>View hospital services and details.</p>
            <ArrowRight />
          </button>

          <button
            className="patient-quick-card"
            onClick={() => handleMenuClick("Notifications")}
          >
            <Bell />
            <h3>Notifications</h3>
            <p>Check your latest updates.</p>
            <ArrowRight />
          </button>

          <button
            className="patient-quick-card"
            onClick={() => handleMenuClick("Emergency Support")}
          >
            <AlertTriangle />
            <h3>Emergency Support</h3>
            <p>View emergency assistance information.</p>
            <ArrowRight />
          </button>

          <button
            className="patient-quick-card"
            onClick={() => handleMenuClick("Language Settings")}
          >
            <Languages />
            <h3>Language Settings</h3>
            <p>Choose your preferred language.</p>
            <ArrowRight />
          </button>
        </div>
      </div>

      <div className="patient-appointments-section">
        <div className="patient-section-heading">
          <div>
            <h2>Recent Appointments</h2>
            <p>Keep track of your consultation requests.</p>
          </div>

          <button
            className="patient-view-all"
            onClick={() => handleMenuClick("Appointments")}
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        {appointments.length === 0 ? (
          <div className="patient-empty-state">
            <CalendarDays size={35} />
            <h3>No appointments yet</h3>
            <p>Book your first appointment with a doctor.</p>
          </div>
        ) : (
          <div className="patient-appointment-list">
            {appointments.slice(0, 3).map((appointment) => (
              <div className="patient-appointment-card" key={appointment.id}>
                <div className="patient-doctor-avatar">
                  <Stethoscope size={23} />
                </div>

                <div className="patient-appointment-info">
                  <h3>{appointment.doctor}</h3>
                  <p>{appointment.department}</p>
                  <span>
                    <CalendarDays size={14} />
                    {appointment.date}
                    <Clock size={14} />
                    {appointment.time}
                  </span>
                </div>

                <span
                  className={`patient-status ${appointment.status?.toLowerCase()}`}
                >
                  {appointment.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="patient-emergency-card">
        <div className="patient-emergency-icon">
          <Phone size={25} />
        </div>

        <div>
          <h3>Medical Emergency?</h3>
          <p>
            If you are facing a medical emergency in India,
            call emergency response number 112 or ambulance service 108.
          </p>
        </div>

        <a href="tel:108" className="patient-emergency-btn">
          <Phone size={16} /> Call 108
        </a>
      </div>
    </>
  );

  const renderAppointments = () => (
    <div className="patient-page-content">
      <div className="patient-page-heading">
        <div>
          <h1>My Appointments</h1>
          <p>Manage and track your appointment requests.</p>
        </div>

        <button
          className="patient-primary-btn"
          onClick={() => handleMenuClick("Book Appointment")}
        >
          <CalendarDays size={17} />
          Book Appointment
        </button>
      </div>

      <div className="patient-search-box">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search doctor, department or status..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="patient-appointment-list">
        {filteredAppointments.length === 0 ? (
          <div className="patient-empty-state">
            <CalendarDays size={35} />
            <h3>No appointments found</h3>
            <p>Try another search or book an appointment.</p>
          </div>
        ) : (
          filteredAppointments.map((appointment) => (
            <div className="patient-appointment-card" key={appointment.id}>
              <div className="patient-doctor-avatar">
                <Stethoscope size={23} />
              </div>

              <div className="patient-appointment-info">
                <h3>{appointment.doctor}</h3>
                <p>{appointment.department}</p>
                <span>
                  <CalendarDays size={14} />
                  {appointment.date}
                  <Clock size={14} />
                  {appointment.time}
                </span>
              </div>

              <span
                className={`patient-status ${appointment.status?.toLowerCase()}`}
              >
                {appointment.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderWaitingList = () => (
    <div className="patient-page-content">
      <div className="patient-page-heading">
        <div>
          <h1>Waiting List</h1>
          <p>View your appointment waiting status.</p>
        </div>
      </div>

      <div className="patient-feature-card">
        <div className="patient-feature-icon">
          <Clock size={30} />
        </div>
        <h2>Waiting List Information</h2>
        <p>
          Your waiting list position and estimated waiting time
          will appear here when the hospital confirms your request
          and provides queue information.
        </p>
        <span className="patient-demo-label">Demo feature</span>
      </div>
    </div>
  );

  const renderActivePage = () => {
    switch (activeMenu) {
      case "Dashboard":
        return renderDashboardHome();

      case "Find Doctors":
        return (
          <DoctorDetails
            onBack={() => handleMenuClick("Dashboard")}
            onBookAppointment={() => handleMenuClick("Book Appointment")}
          />
        );

      case "Book Appointment":
        return (
          <AppointmentBooking
            onBack={() => handleMenuClick("Dashboard")}
            onSubmit={handleAppointmentSubmit}
          />
        );

      case "Appointments":
        return renderAppointments();

      case "Waiting List":
        return renderWaitingList();

      case "Voice Assistant":
        return (
          <VoiceAssistant
            onBack={() => handleMenuClick("Dashboard")}
          />
        );

      case "Notifications":
        return (
          <Notifications
            onBack={() => handleMenuClick("Dashboard")}
          />
        );

      case "Hospital Information":
        return (
          <HospitalInformation
            onBack={() => handleMenuClick("Dashboard")}
          />
        );

      case "Language Settings":
        return <LanguageSelector />;

      case "Emergency Support":
        return <EmergencySupport />;

      case "Patient Profile":
        return (
          <PatientProfile
            onBack={() => handleMenuClick("Dashboard")}
            userId={userId}
          />
        );

      default:
        return renderDashboardHome();
    }
  };

  return (
    <div className="patient-dashboard">
      {sidebarOpen && (
        <div
          className="patient-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`patient-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="patient-sidebar-brand">
          <div className="patient-brand-icon">
            <HeartPulse size={25} />
          </div>

          <div>
            <h2>Voice Peer</h2>
            <span>Healthcare Assistant</span>
          </div>

          <button
            className="patient-sidebar-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="patient-sidebar-profile">
          <div className="patient-profile-avatar">
            <UserRound size={23} />
          </div>

          <div>
            <h3>Patient</h3>
            <p>{userId || "PAT001"}</p>
          </div>
        </div>

        <div className="patient-menu-label">MAIN MENU</div>

        <nav className="patient-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`patient-nav-item ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => handleMenuClick(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>

                {activeMenu === item.name && (
                  <ChevronRight size={16} className="patient-nav-arrow" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="patient-sidebar-bottom">
          <div className="patient-sidebar-help">
            <MessageCircle size={21} />
            <div>
              <h4>Need Help?</h4>
              <p>Talk to our AI assistant.</p>
            </div>
            <button
              onClick={() => handleMenuClick("Voice Assistant")}
              aria-label="Open voice assistant"
            >
              <ArrowRight size={17} />
            </button>
          </div>

          <button className="patient-logout" onClick={onLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="patient-main">
        <header className="patient-topbar">
          <div className="patient-topbar-left">
            <button
              className="patient-menu-toggle"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h2>{activeMenu}</h2>
              <p>Welcome to your healthcare dashboard</p>
            </div>
          </div>

          <div className="patient-topbar-actions">
            <button
              className="patient-language-btn"
              onClick={() => handleMenuClick("Language Settings")}
            >
              <Languages size={18} />
              <span>Language</span>
            </button>

            <button
              className="patient-notification-btn"
              onClick={() => handleMenuClick("Notifications")}
              aria-label="Open notifications"
            >
              <Bell size={20} />
              <span className="patient-notification-dot" />
            </button>

            <button
              className="patient-header-profile"
              onClick={() => handleMenuClick("Patient Profile")}
            >
              <div className="patient-header-avatar">
                <UserRound size={19} />
              </div>
              <span>My Profile</span>
            </button>
          </div>
        </header>

        <section className="patient-page-area">
          {renderActivePage()}
        </section>

        <footer className="patient-footer">
          <span>© 2026 Voice Peer</span>
          <span>
            <ShieldCheck size={14} />
            Your healthcare companion
          </span>
        </footer>
      </main>
    </div>
  );
}

export default PatientDashboard;