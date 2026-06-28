import { useEffect, useState } from "react";
import supabase from "../services/supabase";
import DoctorCard from "./DoctorCard";

export default function DoctorsSection() {

    const [doctors, setDoctors] = useState([]);

    useEffect(() => {

        loadDoctors();

    }, []);

    async function loadDoctors(){

        const {data,error} = await supabase
        .from("doctors")
        .select("*");

        if(!error){

            setDoctors(data);

        }

    }

    return(

        <section className="container py-5">

            <h2 className="text-center fw-bold mb-5">

                Meet Our Specialists

            </h2>

            <div className="row">

                {doctors.map((doctor)=>(

                    <DoctorCard
                        key={doctor.id}
                        doctor={doctor}
                    />

                ))}

            </div>

        </section>

    )

}