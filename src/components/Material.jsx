import React from "react";
import "./Material.css";

const materialheading = "Crafted with excellent material.";
const materialpara = "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.";
const materialbtn = "Explore";
const materialdata = [
    {
        materialimg: "/Images/Illustration/material-1.png",
        materialname: "Nordic chair",
        materialprice: "$50.00"
    },
    {
        materialimg: "/Images/Illustration/material-2.png",
        materialname: "Kruzo Aero Chair",
        materialprice: "$78.00"
    },
    {
        materialimg: "/Images/Illustration/material-3.png",
        materialname: "Ergonomic Chair",
        materialprice: "$43.00"
    }
]

const Material = () => {
    return (
        <section className="container-fluid material-sec">
            <div className="container material-div">
                <div className="row">
                    <div className="col-12 col-md-12 col-lg-3">
                        <h3 className="materialheading">{materialheading}</h3>
                        <p className="materialpara">{materialpara}</p>
                        <nav>
                            <a href="" className="materialbtn">{materialbtn}</a>
                        </nav>
                    </div>
                    <div className="col-12  col-lg-9">
                        <div className="row material-main">
                            {materialdata.map((materialdata, index) => (
                            <figure key={index} className=" col-md-4 col-lg-4 materialdata">
                                <img src={materialdata.materialimg} alt="" />
                                <figcaption>
                                    <h4>{materialdata.materialname}</h4>
                                    <p>{materialdata.materialprice}</p>
                                </figcaption>
                            </figure>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Material;

