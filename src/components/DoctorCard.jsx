import { FaCalendarAlt } from "react-icons/fa";

export default function DoctorCard({doctor}){

    return(

        <div className="col-lg-3 col-md-6 mb-4">

            <div className="card shadow border-0 h-100">

                <img
                    src={`https://ui-avatars.com/api/?name=${doctor.doctor_name}&background=0D6EFD&color=fff&size=200`}
                    className="card-img-top"
                    alt=""
                />

                <div className="card-body">

                    <h5>{doctor.doctor_name}</h5>

                    <p className="text-primary fw-bold">

                        {doctor.specialization}

                    </p>

                    <p>

                        <FaCalendarAlt/>

                        {" "}
                        {doctor.available_days}

                    </p>

                    <button className="btn btn-primary w-100">

                        Book Appointment

                    </button>

                </div>

            </div>

        </div>

    )

}