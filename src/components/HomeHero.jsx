import React from "react";
import "./HomeHero.css";

const heroimage = "/Images/Illustration/herosection.png";
const heroheading = "Modern Interior Design Studio";
const heropara = "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.";
const heroshop = "Shop Now";
const heroExplore = "Explore";

const HomeHero = () => {
    return (
        <section className="container-fluid hero-sec">
            <div className="container hero-div">
                <div className="row">
                    <div className="col-lg-6">
                        <h2 className="heroheading">{heroheading}</h2>
                        <p className="heropara">{heropara}</p>
                        <nav className="heronav">
                            <a href="" className="heroshop">{heroshop}</a>
                            <a href="" className="heroExplore">{heroExplore}</a>
                        </nav>
                    </div>
                    <div className="col-lg-6">
                        <img src={heroimage} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HomeHero;