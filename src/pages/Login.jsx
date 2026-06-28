import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import supabase from "../services/supabase";

export default function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleLogin(e) {
    e.preventDefault();

    console.log("Trying Login...");
    console.log(loginData);

    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .eq("email", loginData.email)
      .eq("password", loginData.password);

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      alert(error.message);
      return;
    }

    if (!data || data.length === 0) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem("patient", JSON.stringify(data[0]));

    alert("Login Successful!");

    navigate("/");
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-5">

            <div className="card shadow-lg border-0">

              <div className="card-body p-5">

                <h2 className="text-center mb-4">
                  🔐 Patient Login
                </h2>

                <form onSubmit={handleLogin}>

                  <div className="mb-3">
                    <label className="form-label">
                      Email
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={loginData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={loginData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="d-grid mb-3">

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg rounded-pill"
                    >
                      Login
                    </button>

                  </div>

                  <div className="text-center">

                    Don't have an account?

                    <Link
                      to="/register"
                      className="ms-2"
                    >
                      Register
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