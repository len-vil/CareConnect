import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import supabase from "../services/supabase";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getDoctors();
  }, []);

  async function getDoctors() {
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .order("doctor_name", { ascending: true });

    if (!error) {
      setDoctors(data);
    } else {
      console.log(error);
    }
  }

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.doctor_name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container py-5">

        {/* Heading */}

        <div className="text-center mb-5">

          <h1 className="fw-bold display-5">
            👨‍⚕️ Our Doctors
          </h1>

          <p className="text-muted fs-5">
            Choose from our experienced healthcare specialists
          </p>

        </div>

        {/* Search */}

        <div className="row justify-content-center mb-5">

          <div className="col-lg-6">

            <input
              type="text"
              className="form-control form-control-lg shadow-sm"
              placeholder="🔍 Search Doctor or Specialization..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

        {/* Doctor Cards */}

        <div className="row">

          {filteredDoctors.length === 0 ? (

            <div className="text-center">

              <h3>No Doctors Found</h3>

            </div>

          ) : (

            filteredDoctors.map((doctor) => (

              <div
                className="col-lg-3 col-md-6 mb-4"
                key={doctor.id}
              >

                <div
                  className="card border-0 shadow-lg h-100"
                  style={{
                    borderRadius: "20px",
                    transition: "0.3s"
                  }}
                >

                  <div className="card-body text-center">

                    <img
                      src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
                      alt="Doctor"
                      width="130"
                      className="mb-3"
                    />

                    <h3 className="fw-bold">
                      {doctor.doctor_name}
                    </h3>

                    <span className="badge bg-primary px-3 py-2 mb-2">
                      {doctor.specialization}
                    </span>

                    <br />

                    <span className="badge bg-success px-3 py-2 mb-3">
                      🟢 Available Now
                    </span>

                    <div className="mt-3">

                      <p className="mb-1">

                        <strong>📅 Available Days</strong>

                      </p>

                      <p className="text-muted">

                        {doctor.available_days}

                      </p>

                    </div>

                    <div className="mb-3">

                      <h5 className="text-warning">

                        ⭐⭐⭐⭐⭐

                      </h5>

                    </div>

                    <div className="mb-3">

                      <h6 className="text-success">

                        Consultation Fee

                      </h6>

                      <h3 className="fw-bold">

                        ₹500

                      </h3>

                    </div>

                    <div className="d-grid">

                      <Link
                        to="/book"
                        className="btn btn-primary btn-lg rounded-pill"
                      >
                        📅 Book Appointment
                      </Link>

                    </div>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

      <Footer />
    </>
  );
}