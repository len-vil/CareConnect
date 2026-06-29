import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import supabase from "../services/supabase";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAppointments();
  }, []);

  async function getAppointments() {
    const patient = JSON.parse(localStorage.getItem("patient"));

    if (!patient) {
      alert("Please login first.");
      return;
    }

    const { data, error } = await supabase
      .from("appointments")
      .select(
        `
        *,
        doctors(
          doctor_name
        )
      `
      )
      .eq("patient_id", patient.id)
      .order("appointment_date", { ascending: true });

    if (error) {
      console.log(error);
    } else {
      setAppointments(data);
    }
  }

  async function cancelAppointment(id) {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    const { error } = await supabase
      .from("appointments")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      alert("Appointment Cancelled Successfully!");
      getAppointments();
    }
  }

  const filteredAppointments = appointments.filter((appointment) =>
    appointment.doctors?.doctor_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold">📅 My Appointments</h1>

          <p className="text-muted">
            View all your booked appointments
          </p>
        </div>

        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Search by Doctor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="card shadow-lg border-0">
          <div className="card-body">
            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-dark">
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="text-center py-5"
                      >
                        No Appointments Found
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((appointment) => (
                      <tr key={appointment.id}>

                        <td>{appointment.patient_name}</td>

                        <td>{appointment.doctors?.doctor_name}</td>

                        <td>
                          {new Date(
                            appointment.appointment_date
                          ).toLocaleDateString()}
                        </td>

                        <td>
                          {new Date(
                            `1970-01-01T${appointment.appointment_time}`
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>

                        <td>
                          <span
                            className={`badge rounded-pill ${
                              appointment.status === "Scheduled"
                                ? "bg-success"
                                : appointment.status === "Pending"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                          >
                            {appointment.status}
                          </span>
                        </td>

                        <td>
                          {appointment.status === "Pending" ? (
                            <button
                              className="btn btn-danger btn-sm rounded-pill"
                              onClick={() =>
                                cancelAppointment(appointment.id)
                              }
                            >
                              ❌ Cancel
                            </button>
                          ) : (
                            <span className="text-success fw-bold">
                              ✔ Completed
                            </span>
                          )}
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}