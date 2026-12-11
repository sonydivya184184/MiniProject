import React, { useState } from "react";
import {
  Search,
  Plus,
  Stethoscope,
  UserRound,
  Clock,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  Trash2,
  X
} from "lucide-react";
import "./DoctorManagement.css";

const initialDoctors = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    department: "Cardiology",
    qualification: "MBBS, MD, DM",
    experience: "12 Years",
    phone: "+91 9876543210",
    email: "ananya@hospital.demo",
    available: true
  },
  {
    id: 2,
    name: "Dr. Rahul Kumar",
    department: "General Medicine",
    qualification: "MBBS, MD",
    experience: "10 Years",
    phone: "+91 9876543211",
    email: "rahul@hospital.demo",
    available: true
  },
  {
    id: 3,
    name: "Dr. Priya Menon",
    department: "Neurology",
    qualification: "MBBS, MD, DM",
    experience: "9 Years",
    phone: "+91 9876543212",
    email: "priya@hospital.demo",
    available: false
  },
  {
    id: 4,
    name: "Dr. Kiran Kumar",
    department: "Orthopedics",
    qualification: "MBBS, MS",
    experience: "11 Years",
    phone: "+91 9876543213",
    email: "kiran@hospital.demo",
    available: true
  }
];

const emptyForm = {
  name: "",
  department: "",
  qualification: "",
  experience: "",
  phone: "",
  email: ""
};

function DoctorManagement() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.name} ${doctor.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleAddDoctor = (e) => {
    e.preventDefault();

    const newDoctor = {
      ...form,
      id: Date.now(),
      available: true
    };

    setDoctors((previous) => [...previous, newDoctor]);
    setForm(emptyForm);
    setShowForm(false);
  };

  const toggleAvailability = (id) => {
    setDoctors((previous) =>
      previous.map((doctor) =>
        doctor.id === id
          ? { ...doctor, available: !doctor.available }
          : doctor
      )
    );
  };

  const deleteDoctor = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this doctor?"
    );

    if (confirmed) {
      setDoctors((previous) =>
        previous.filter((doctor) => doctor.id !== id)
      );
    }
  };

  return (
    <div className="doctor-management">
      <div className="doctor-management-header">
        <div>
          <span className="doctor-management-label">
            ADMINISTRATION
          </span>
          <h1>Doctor Management</h1>
          <p>Manage hospital doctors and their availability.</p>
        </div>

        <button
          className="doctor-add-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Doctor
        </button>
      </div>

      <div className="doctor-management-stats">
        <div className="doctor-management-stat">
          <div className="doctor-management-stat-icon blue">
            <Stethoscope size={22} />
          </div>
          <div>
            <h2>{doctors.length}</h2>
            <p>Total Doctors</p>
          </div>
        </div>

        <div className="doctor-management-stat">
          <div className="doctor-management-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <h2>{doctors.filter((d) => d.available).length}</h2>
            <p>Available Doctors</p>
          </div>
        </div>

        <div className="doctor-management-stat">
          <div className="doctor-management-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <h2>{doctors.filter((d) => !d.available).length}</h2>
            <p>Unavailable Doctors</p>
          </div>
        </div>
      </div>

      <div className="doctor-management-content">
        <div className="doctor-list-heading">
          <div>
            <h2>Hospital Doctors</h2>
            <p>View and manage registered doctors.</p>
          </div>

          <div className="doctor-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="doctor-management-grid">
          {filteredDoctors.map((doctor) => (
            <div className="doctor-management-card" key={doctor.id}>
              <div className="doctor-card-top">
                <div className="doctor-profile-icon">
                  <UserRound size={28} />
                </div>

                <span
                  className={
                    doctor.available
                      ? "doctor-availability available"
                      : "doctor-availability unavailable"
                  }
                >
                  {doctor.available ? "Available" : "Unavailable"}
                </span>
              </div>

              <h3>{doctor.name}</h3>
              <p className="doctor-department">
                {doctor.department}
              </p>

              <div className="doctor-info-row">
                <Stethoscope size={15} />
                <span>{doctor.qualification || "Not provided"}</span>
              </div>

              <div className="doctor-info-row">
                <Clock size={15} />
                <span>{doctor.experience || "Not provided"}</span>
              </div>

              <div className="doctor-info-row">
                <Phone size={15} />
                <span>{doctor.phone || "Not provided"}</span>
              </div>

              <div className="doctor-info-row">
                <Mail size={15} />
                <span>{doctor.email || "Not provided"}</span>
              </div>

              <div className="doctor-card-actions">
                <button
                  className="doctor-toggle-button"
                  onClick={() => toggleAvailability(doctor.id)}
                >
                  {doctor.available
                    ? "Mark Unavailable"
                    : "Mark Available"}
                </button>

                <button
                  className="doctor-delete-button"
                  onClick={() => deleteDoctor(doctor.id)}
                  title="Delete doctor"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="doctor-management-empty">
            <Stethoscope size={35} />
            <h3>No doctors found</h3>
            <p>Try another search or add a new doctor.</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="doctor-modal-overlay">
          <div className="doctor-modal">
            <div className="doctor-modal-header">
              <div>
                <h2>Add New Doctor</h2>
                <p>Enter the doctor's information below.</p>
              </div>

              <button
                className="doctor-modal-close"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleAddDoctor}>
              <label>Doctor Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter doctor name"
                required
              />

              <label>Department</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                required
              >
                <option value="">Select department</option>
                <option>Cardiology</option>
                <option>General Medicine</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
                <option>Dermatology</option>
                <option>Pediatrics</option>
                <option>ENT</option>
              </select>

              <label>Qualification</label>
              <input
                name="qualification"
                value={form.qualification}
                onChange={handleChange}
                placeholder="Example: MBBS, MD"
                required
              />

              <label>Experience</label>
              <input
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="Example: 5 Years"
                required
              />

              <label>Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />

              <button type="submit" className="doctor-save-button">
                <Plus size={17} />
                Save Doctor
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DoctorManagement;