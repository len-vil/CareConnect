import { FaUserMd, FaCalendarCheck, FaBell, FaHospital } from "react-icons/fa";

export default function Services() {

    const services = [
        {
            icon: <FaUserMd size={45} className="text-primary" />,
            title: "Expert Doctors",
            desc: "Consult highly experienced specialists."
        },
        {
            icon: <FaCalendarCheck size={45} className="text-success" />,
            title: "Easy Booking",
            desc: "Book appointments online in seconds."
        },
        {
            icon: <FaBell size={45} className="text-warning" />,
            title: "Appointment Reminder",
            desc: "Never miss an appointment again."
        },
        {
            icon: <FaHospital size={45} className="text-danger" />,
            title: "Quality Healthcare",
            desc: "Trusted care with modern facilities."
        }
    ];

    return (

        <section className="container py-5">

            <h2 className="text-center fw-bold mb-5">
                Our Services
            </h2>

            <div className="row">

                {services.map((service, index) => (

                    <div className="col-lg-3 col-md-6 mb-4" key={index}>

                        <div className="card border-0 shadow text-center p-4 h-100">

                            {service.icon}

                            <h4 className="mt-3">
                                {service.title}
                            </h4>

                            <p>
                                {service.desc}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}