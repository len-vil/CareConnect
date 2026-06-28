import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const patient = JSON.parse(localStorage.getItem("patient"));

  function handleLogout() {
    localStorage.removeItem("patient");
    alert("Logged Out Successfully!");
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          🏥 CareConnect
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/doctors">
                Doctors
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/book">
                Book Appointment
              </Link>
            </li>

            {/* Show only when logged in */}
            {patient && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/appointments">
                    My Appointments
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    Profile
                  </Link>
                </li>
              </>
            )}

            {/* Keep Admin for project demo */}
            <li className="nav-item">
              <Link className="nav-link" to="/admin-login">
                Admin
              </Link>
            </li>

            {/* Before Login */}
            {!patient ? (
              <>
                <li className="nav-item ms-2">
                  <Link
                    className="btn btn-outline-light rounded-pill px-3 me-2"
                    to="/register"
                  >
                    Register
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="btn btn-light text-primary rounded-pill px-3"
                    to="/login"
                  >
                    Login
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-3">
                  <span className="navbar-text text-white me-3">
                    👋 Hi, {patient.name}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger rounded-pill px-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>

        </div>

      </div>
    </nav>
  );
}