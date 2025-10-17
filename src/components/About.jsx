import React from "react";
import AboutHero from "./AboutHero";
import Choose from "./Choose";
import Team from "./Team";
import Testimonials from "./Testimonials";
import Footer from "./Footer"

const About=()=>{
    return(
        <section>
            <AboutHero/>
            <Choose/>
            <Team/>
            <Testimonials/>
            <Footer/>
        </section>
    )
}

export default About;