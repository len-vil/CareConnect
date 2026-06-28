import { useEffect, useState } from "react";
import supabase from "../services/supabase";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);

  const patient = JSON.parse(localStorage.getItem("patient"));

  const [appointment, setAppointment] = useState({
    doctor_id: "",
    appointment_date: "",
    appointment_time: "",
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  async function loadDoctors() {
    const { data, error } = await supabase
      .from("doctors")
      .select("*");

    if (!error) {
      setDoctors(data);
    }
  }

  function handleChange(e) {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  }

  async function bookAppointment(e) {
    e.preventDefault();

    if (!patient) {
      alert("Please login first.");
      return;
    }

    const { error } = await supabase
      .from("appointments")
      .insert([
        {
          patient_id: patient.id,
          patient_name: patient.name,
          patient_email: patient.email,
          doctor_id: appointment.doctor_id,
          appointment_date: appointment.appointment_date,
          appointment_time: appointment.appointment_time,
          status: "Pending",
          reminder_sent: false,
        },
      ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Appointment Booked Successfully!");

      setAppointment({
        doctor_id: "",
        appointment_date: "",
        appointment_time: "",
      });
    }
  }

  return (
    <div className="container py-5">
      <div className="card shadow-lg p-4">

        <h1 className="mb-4">Book Appointment</h1>

        {patient && (
          <div className="alert alert-info">
            <strong>Patient:</strong> {patient.name}<br />
            <strong>Email:</strong> {patient.email}
          </div>
        )}

        <form onSubmit={bookAppointment}>

          <select
            className="form-select mb-3"
            name="doctor_id"
            value={appointment.doctor_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Doctor</option>

            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.doctor_name} ({doctor.specialization})
              </option>
            ))}
          </select>

          <input
            type="date"
            className="form-control mb-3"
            name="appointment_date"
            value={appointment.appointment_date}
            onChange={handleChange}
            required
          />

          <input
            type="time"
            className="form-control mb-4"
            name="appointment_time"
            value={appointment.appointment_time}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Book Appointment
          </button>

        </form>

      </div>
    </div>
  );
}