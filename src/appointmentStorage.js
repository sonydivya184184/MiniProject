const STORAGE_KEY = "voicePeerAppointments";
const UPDATE_EVENT = "voicePeerAppointmentsUpdated";

// Get all appointments
export function getAppointments() {
  try {
    const savedAppointments = localStorage.getItem(STORAGE_KEY);
    return savedAppointments ? JSON.parse(savedAppointments) : [];
  } catch (error) {
    console.error("Unable to load appointments:", error);
    return [];
  }
}

// Save appointments
export function saveAppointments(appointments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));

  // Notify other components in the same browser tab
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

// Add a new appointment
export function addAppointment(appointment) {
  const appointments = getAppointments();

  const updatedAppointments = [
    ...appointments,
    appointment
  ];

  saveAppointments(updatedAppointments);

  return updatedAppointments;
}

// Update appointment status
export function updateAppointmentStatus(id, status) {
  const appointments = getAppointments();

  const updatedAppointments = appointments.map((appointment) =>
    String(appointment.id) === String(id)
      ? { ...appointment, status }
      : appointment
  );

  saveAppointments(updatedAppointments);

  return updatedAppointments;
}

// Listen for appointment updates
export function subscribeToAppointments(callback) {
  const handleUpdate = () => callback(getAppointments());

  window.addEventListener(UPDATE_EVENT, handleUpdate);
  window.addEventListener("storage", handleUpdate);

  return () => {
    window.removeEventListener(UPDATE_EVENT, handleUpdate);
    window.removeEventListener("storage", handleUpdate);
  };
}