import React from "react";
import ServiceHome from "./ServiceHome";
import EasyService from "./EasyService";
import Material from "./Material";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

const Services=()=>{
    return(
        <section>
            <ServiceHome/>
            <EasyService/>
            <Material/>
            <Testimonials/>
            <Footer/>
        </section>
    )
}

export default Services;