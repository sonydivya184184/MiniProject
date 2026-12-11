import React from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Star,
  GraduationCap,
  BriefcaseMedical,
  Stethoscope,
  CheckCircle
} from "lucide-react";
import "./DoctorDetails.css";

const doctors = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    department: "Cardiology",
    qualification: "MBBS, MD, DM (Cardiology)",
    experience: "12 Years",
    rating: "4.9",
    availability: "Available",
    timings: "09:00 AM - 01:00 PM",
    description:
      "Specializes in heart health, cardiac consultation and preventive cardiovascular care.",
    color: "doctor-blue",
    initials: "AS"
  },
  {
    id: 2,
    name: "Dr. Rahul Kumar",
    specialty: "General Physician",
    department: "General Medicine",
    qualification: "MBBS, MD (General Medicine)",
    experience: "10 Years",
    rating: "4.8",
    availability: "Available",
    timings: "10:00 AM - 02:00 PM",
    description:
      "Provides general health consultations, routine checkups and primary medical care.",
    color: "doctor-green",
    initials: "RK"
  },
  {
    id: 3,
    name: "Dr. Priya Menon",
    specialty: "Neurologist",
    department: "Neurology",
    qualification: "MBBS, MD, DM (Neurology)",
    experience: "9 Years",
    rating: "4.9",
    availability: "Available",
    timings: "09:30 AM - 12:30 PM",
    description:
      "Focuses on neurological consultations and conditions affecting the nervous system.",
    color: "doctor-purple",
    initials: "PM"
  },
  {
    id: 4,
    name: "Dr. Kiran Kumar",
    specialty: "Orthopedic Specialist",
    department: "Orthopedics",
    qualification: "MBBS, MS (Orthopedics)",
    experience: "11 Years",
    rating: "4.7",
    availability: "Available",
    timings: "02:00 PM - 05:00 PM",
    description:
      "Provides consultations for bone, joint and musculoskeletal health.",
    color: "doctor-orange",
    initials: "KK"
  }
];

function DoctorDetails({ onBack, onBookAppointment }) {
  return (
    <div className="doctor-details-page">

      <div className="doctor-details-container">

        <button className="doctor-back-button" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="doctor-page-heading">
          <span>OUR MEDICAL TEAM</span>
          <h1>Meet Our Doctors</h1>
          <p>
            Explore our demo doctor profiles and their
            consultation information.
          </p>
        </div>

        <div className="doctor-search-info">
          <Stethoscope size={21} />
          <div>
            <strong>Find the right specialist</strong>
            <p>
              Choose a department and explore available doctors.
            </p>
          </div>
        </div>

        <div className="doctor-list">

          {doctors.map((doctor) => (
            <div className="doctor-card" key={doctor.id}>

              <div className="doctor-card-top">

                <div className={`doctor-avatar ${doctor.color}`}>
                  {doctor.initials}
                </div>

                <div className="doctor-main-info">
                  <h2>{doctor.name}</h2>
                  <p>{doctor.specialty}</p>
                  <span className="doctor-department">
                    {doctor.department}
                  </span>
                </div>

                <div className="doctor-rating">
                  <Star size={16} fill="currentColor" />
                  {doctor.rating}
                </div>

              </div>

              <p className="doctor-description">
                {doctor.description}
              </p>

              <div className="doctor-information-grid">

                <div>
                  <GraduationCap size={18} />
                  <div>
                    <small>Qualification</small>
                    <strong>{doctor.qualification}</strong>
                  </div>
                </div>

                <div>
                  <BriefcaseMedical size={18} />
                  <div>
                    <small>Experience</small>
                    <strong>{doctor.experience}</strong>
                  </div>
                </div>

                <div>
                  <Clock size={18} />
                  <div>
                    <small>Consultation Hours</small>
                    <strong>{doctor.timings}</strong>
                  </div>
                </div>

                <div>
                  <MapPin size={18} />
                  <div>
                    <small>Department</small>
                    <strong>{doctor.department}</strong>
                  </div>
                </div>

              </div>

              <div className="doctor-card-bottom">

                <span className="doctor-available">
                  <CheckCircle size={15} />
                  {doctor.availability}
                </span>

                <button
                  onClick={() => onBookAppointment(doctor)}
                >
                  <CalendarDays size={17} />
                  Book Appointment
                </button>

              </div>

            </div>
          ))}

        </div>

        <div className="doctor-disclaimer">
          <Phone size={18} />
          <p>
            These are sample doctor profiles for demonstration.
            Actual doctor details and availability must be
            provided by the hospital.
          </p>
        </div>

      </div>
    </div>
  );
}

export default DoctorDetails;