import React, { useState } from "react";
import {
  Plus,
  Search,
  Building2,
  Users,
  Stethoscope,
  Edit3,
  Trash2,
  X,
  Save,
  Activity
} from "lucide-react";
import "./DepartmentManagement.css";

const initialDepartments = [
  {
    id: 1,
    name: "Cardiology",
    description: "Heart and cardiovascular care.",
    doctorCount: 4,
    location: "Block A - Floor 1",
    status: "Active"
  },
  {
    id: 2,
    name: "General Medicine",
    description: "General health consultations and treatment.",
    doctorCount: 6,
    location: "Block A - Floor 2",
    status: "Active"
  },
  {
    id: 3,
    name: "Neurology",
    description: "Brain, spine and nervous system care.",
    doctorCount: 3,
    location: "Block B - Floor 1",
    status: "Active"
  },
  {
    id: 4,
    name: "Orthopedics",
    description: "Bone, joint and muscle treatment.",
    doctorCount: 3,
    location: "Block B - Floor 2",
    status: "Active"
  },
  {
    id: 5,
    name: "Dermatology",
    description: "Skin, hair and nail care.",
    doctorCount: 2,
    location: "Block C - Floor 1",
    status: "Active"
  },
  {
    id: 6,
    name: "Pediatrics",
    description: "Medical care for infants and children.",
    doctorCount: 2,
    location: "Block C - Floor 2",
    status: "Active"
  }
];

const emptyDepartment = {
  name: "",
  description: "",
  doctorCount: 0,
  location: "",
  status: "Active"
};

function DepartmentManagement() {
  const [departments, setDepartments] = useState(initialDepartments);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyDepartment);

  const filteredDepartments = departments.filter((department) =>
    `${department.name} ${department.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyDepartment);
    setShowForm(true);
  };

  const openEditForm = (department) => {
    setEditingId(department.id);
    setForm({
      name: department.name,
      description: department.description,
      doctorCount: department.doctorCount,
      location: department.location,
      status: department.status
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setDepartments((previous) =>
        previous.map((department) =>
          department.id === editingId
            ? {
                ...department,
                ...form,
                doctorCount: Number(form.doctorCount)
              }
            : department
        )
      );
    } else {
      setDepartments((previous) => [
        ...previous,
        {
          ...form,
          id: Date.now(),
          doctorCount: Number(form.doctorCount)
        }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyDepartment);
  };

  const deleteDepartment = (id) => {
    if (window.confirm("Delete this department?")) {
      setDepartments((previous) =>
        previous.filter((department) => department.id !== id)
      );
    }
  };

  const toggleStatus = (id) => {
    setDepartments((previous) =>
      previous.map((department) =>
        department.id === id
          ? {
              ...department,
              status:
                department.status === "Active"
                  ? "Inactive"
                  : "Active"
            }
          : department
      )
    );
  };

  return (
    <div className="department-page">
      <div className="department-header">
        <div>
          <span className="department-label">ADMINISTRATION</span>
          <h1>Department Management</h1>
          <p>Manage hospital departments and their information.</p>
        </div>

        <button className="department-add-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Department
        </button>
      </div>

      <div className="department-stats">
        <div className="department-stat-card">
          <div className="department-stat-icon blue">
            <Building2 size={23} />
          </div>
          <div>
            <h2>{departments.length}</h2>
            <p>Total Departments</p>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon green">
            <Activity size={23} />
          </div>
          <div>
            <h2>
              {departments.filter((d) => d.status === "Active").length}
            </h2>
            <p>Active Departments</p>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon purple">
            <Users size={23} />
          </div>
          <div>
            <h2>
              {departments.reduce(
                (total, department) =>
                  total + Number(department.doctorCount),
                0
              )}
            </h2>
            <p>Assigned Doctors</p>
          </div>
        </div>
      </div>

      <div className="department-content">
        <div className="department-toolbar">
          <div>
            <h2>Hospital Departments</h2>
            <p>View and update department information.</p>
          </div>

          <div className="department-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search departments..."
            />
          </div>
        </div>

        <div className="department-grid">
          {filteredDepartments.map((department) => (
            <div className="department-card" key={department.id}>
              <div className="department-card-top">
                <div className="department-card-icon">
                  <Stethoscope size={25} />
                </div>

                <span
                  className={
                    department.status === "Active"
                      ? "department-status active"
                      : "department-status inactive"
                  }
                >
                  {department.status}
                </span>
              </div>

              <h3>{department.name}</h3>
              <p className="department-description">
                {department.description}
              </p>

              <div className="department-detail">
                <Users size={16} />
                <span>{department.doctorCount} Doctors</span>
              </div>

              <div className="department-detail">
                <Building2 size={16} />
                <span>{department.location}</span>
              </div>

              <div className="department-card-actions">
                <button
                  className="department-edit-btn"
                  onClick={() => openEditForm(department)}
                >
                  <Edit3 size={15} />
                  Edit
                </button>

                <button
                  className="department-toggle-btn"
                  onClick={() => toggleStatus(department.id)}
                >
                  {department.status === "Active" ? "Deactivate" : "Activate"}
                </button>

                <button
                  className="department-delete-btn"
                  onClick={() => deleteDepartment(department.id)}
                  title="Delete department"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDepartments.length === 0 && (
          <div className="department-empty">
            <Building2 size={35} />
            <h3>No departments found</h3>
            <p>Try a different search or add a department.</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="department-modal-overlay">
          <div className="department-modal">
            <div className="department-modal-header">
              <div>
                <h2>{editingId ? "Edit Department" : "Add Department"}</h2>
                <p>Enter department information.</p>
              </div>

              <button
                className="department-close-btn"
                onClick={() => setShowForm(false)}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Department Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter department name"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter department description"
                required
              />

              <label>Number of Doctors</label>
              <input
                type="number"
                name="doctorCount"
                min="0"
                value={form.doctorCount}
                onChange={handleChange}
                required
              />

              <label>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Example: Block A - Floor 1"
                required
              />

              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <button type="submit" className="department-save-btn">
                <Save size={17} />
                {editingId ? "Update Department" : "Save Department"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepartmentManagement;