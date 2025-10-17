import React from "react";
import {Routes,Route} from "react-router";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import Shop from "./components/Shop";
import About  from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact"


const App=()=>{
    return(
        <section>
            <Navigation/>
            <Routes>
                <Route path="/" element ={<Home/>}/>
                <Route path="/Shop" element ={<Shop/>}/>
                <Route path="/About" element ={<About/>}/>
                <Route path="/Services" element ={<Services/>}/>
                <Route path="/Contact" element ={<Contact/>}/>
            </Routes>
        </section>
    );
};

export default App;