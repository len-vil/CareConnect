import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({ username: "", password: "" });

  function handleChange(e) {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  }

  function handleLogin(e) {
    e.preventDefault();
    if (admin.username === "admin" && admin.password === "admin123") {
      localStorage.setItem("admin","true");
      navigate("/admin");
    } else {
      alert("Invalid Admin Credentials");
    }
  }

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-5">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <h2 className="text-center mb-4">🔐 Admin Login</h2>
                <form onSubmit={handleLogin}>
                  <div className="mb-3">
                    <label>Username</label>
                    <input className="form-control" name="username" onChange={handleChange} required />
                  </div>
                  <div className="mb-4">
                    <label>Password</label>
                    <input type="password" className="form-control" name="password" onChange={handleChange} required />
                  </div>
                  <button className="btn btn-primary w-100">Login</button>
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
