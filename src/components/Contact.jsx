import React from "react";
import ContactHome from "./ContactHome";
import ContactMsg from "./ContactMsg";
import Footer from "./Footer";

const contact=()=>{
    return(
        <section>
            <ContactHome/>
            <ContactMsg/>
            <Footer/>
        </section>
    )
}

export default contact;