import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import supabase from "../services/supabase";

export default function Register() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    gender: "",
    password: "",
  });

  function handleChange(e) {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("patients")
      .insert([patient]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Registration Successful!");

    setPatient({
      name: "",
      age: "",
      phone: "",
      email: "",
      gender: "",
      password: "",
    });

    navigate("/login");
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-6">

            <div className="card shadow-lg border-0">

              <div className="card-body p-5">

                <h2 className="text-center mb-4">
                  👤 Patient Registration
                </h2>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label">Full Name</label>

                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={patient.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Age</label>

                    <input
                      type="number"
                      className="form-control"
                      name="age"
                      value={patient.age}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone</label>

                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={patient.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>

                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={patient.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Gender</label>

                    <select
                      className="form-select"
                      name="gender"
                      value={patient.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Password</label>

                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={patient.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="d-grid mb-3">

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg rounded-pill"
                    >
                      Register
                    </button>

                  </div>

                  <div className="text-center">

                    Already have an account?

                    <Link
                      to="/login"
                      className="ms-2"
                    >
                      Login
                    </Link>

                  </div>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}