import React from "react";
import HomeHero from "./HomeHero";
import Material from "./Material";
import Choose from "./Choose";
import Interior from "./Interior";
import Recent from "./Recent";
import Footer from "./Footer";
import Testimonials from "./Testimonials"

const Home=()=>{
    return(
        <section>
            <HomeHero/>
            <Material/>
            <Choose/>
            <Interior/>
            <Testimonials/>
            <Recent/>
            <Footer/>
        </section>
    )
}

export default Home;