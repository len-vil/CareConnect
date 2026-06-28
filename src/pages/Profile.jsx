import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Profile() {
  const patient = JSON.parse(localStorage.getItem("patient"));

  if (!patient) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">
          <h2>Please Login First</h2>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div className="card shadow-lg border-0">

              <div className="card-body p-5">

                <div className="text-center">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile"
                    width="150"
                    className="mb-3"
                  />

                  <h1 className="fw-bold">
                    Patient Profile
                  </h1>

                </div>

                <hr className="my-4" />

                <div className="row">

                  <div className="col-md-6 mb-4">

                    <h5>👤 Name</h5>

                    <p className="text-muted fs-5">
                      {patient.name}
                    </p>

                  </div>

                  <div className="col-md-6 mb-4">

                    <h5>📧 Email</h5>

                    <p className="text-muted fs-5">
                      {patient.email}
                    </p>

                  </div>

                  <div className="col-md-6 mb-4">

                    <h5>📱 Phone</h5>

                    <p className="text-muted fs-5">
                      {patient.phone}
                    </p>

                  </div>

                  <div className="col-md-6 mb-4">

                    <h5>🎂 Age</h5>

                    <p className="text-muted fs-5">
                      {patient.age}
                    </p>

                  </div>

                  <div className="col-md-6">

                    <h5>🚻 Gender</h5>

                    <p className="text-muted fs-5">
                      {patient.gender}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}