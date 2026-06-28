import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-light py-5">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <h1 className="display-4 fw-bold">
              Healthcare made simple.
            </h1>

            <p className="lead mt-3">
              Book appointments, consult expert doctors,
              and receive appointment reminders online.
            </p>

            <Link
              to="/book"
              className="btn btn-primary btn-lg mt-3"
            >
              Book Appointment
            </Link>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700"
              className="img-fluid rounded shadow"
              alt="Doctor"
            />
          </div>

        </div>
      </div>
    </section>
  );
}