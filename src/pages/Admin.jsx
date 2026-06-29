import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import supabase from "../services/supabase";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Admin() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("admin");
  if (!isAdmin) return <Navigate to="/admin-login" />;
  function adminLogout(){ localStorage.removeItem("admin"); navigate("/admin-login"); }

  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);

  async function loadAppointments() {

    const { data, error } = await supabase
      .from("appointments")
      .select(`
        *,
        doctors(doctor_name)
      `)
      .order("appointment_date", { ascending: true });

    if (!error) {
      setAppointments(data);
    }

  }

  async function deleteAppointment(id) {

    const confirmDelete = window.confirm(
      "Delete this appointment?"
    );

    if (!confirmDelete) return;

    await supabase
      .from("appointments")
      .delete()
      .eq("id", id);

    loadAppointments();

  }
  async function completeAppointment(id) {

  const confirmComplete = window.confirm(
    "Mark this appointment as Completed?"
  );

  if (!confirmComplete) return;

  const { error } = await supabase
    .from("appointments")
    .update({
      status: "Completed",
    })
    .eq("id", id);

  if (error) {
    alert(error.message);
  } else {
    alert("Appointment marked as Completed!");
    loadAppointments();
  }

}

  const filteredAppointments = appointments.filter((appointment) =>
    appointment.patient_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-5">
<button className="btn btn-danger" onClick={adminLogout}>Logout</button>
<div>

          <h1 className="fw-bold">
            🏥 Admin Dashboard
          </h1>

          <p className="text-muted">
            Healthcare Appointment Management System
          </p>

        </div>
</div>

        {/* Dashboard Cards */}

        <div className="row g-4 mb-5">

          <div className="col-lg-3 col-md-6">

            <div className="card bg-primary text-white shadow border-0">

              <div className="card-body text-center">

                <h6>Total Appointments</h6>

                <h1 className="display-4 fw-bold">
                  {appointments.length}
                </h1>

              </div>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="card bg-success text-white shadow border-0">

              <div className="card-body text-center">

                <h6>Scheduled</h6>

                <h1 className="display-4 fw-bold">
                  {
                    appointments.filter(
                      (a) => a.status === "Scheduled"
                    ).length
                  }
                </h1>

              </div>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="card bg-warning text-dark shadow border-0">

              <div className="card-body text-center">

                <h6>Pending</h6>

                <h1 className="display-4 fw-bold">
                  {
                    appointments.filter(
                      (a) => a.status === "Pending"
                    ).length
                  }
                </h1>

              </div>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="card bg-info text-white shadow border-0">

              <div className="card-body text-center">

                <h6>Completed</h6>

                <h1 className="display-4 fw-bold">
                  {
                    appointments.filter(
                      (a) => a.status === "Completed"
                    ).length
                  }
                </h1>

              </div>

            </div>

          </div>

        </div>

        {/* Search */}

        <div className="card shadow border-0 mb-4">

          <div className="card-body">

            <input
              type="text"
              className="form-control"
              placeholder="Search Patient..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* Table */}

        <div className="card shadow-lg border-0">

          <div className="card-body">

            <h3 className="mb-4">
              Appointment List
            </h3>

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

                        <td>

                          <strong>

                            {appointment.patient_name}

                          </strong>

                        </td>

                        <td>

                          {appointment.doctors?.doctor_name}

                        </td>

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
                            className={`badge rounded-pill px-3 py-2 ${
  appointment.status === "Completed"
    ? "bg-success"
    : appointment.status === "Pending"
    ? "bg-warning text-dark"
    : appointment.status === "Scheduled"
    ? "bg-primary"
    : "bg-secondary"
}`}
                          >

                            {appointment.status}

                          </span>

                        </td>

                        <td>

  {appointment.status !== "Completed" && (
    <button
      className="btn btn-success btn-sm me-2"
      onClick={() => completeAppointment(appointment.id)}
    >
      ✅ Complete
    </button>
  )}

  <button
    className="btn btn-danger btn-sm"
    onClick={() => deleteAppointment(appointment.id)}
  >
    🗑 Delete
  </button>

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