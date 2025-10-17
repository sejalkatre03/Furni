import React from "react";
import "./Interior.css";

const interiorimg1 = "/Images/Illustration/grid1.jpg";
const interiorimg2 = "/Images/Illustration/grid2.jpg";
const interiorimg3 = "/Images/Illustration/grid3.jpg";
const interiorheading = "We Help You Make Modern Interior Design";
const interiorpara = "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant morbi tristique senectus et netus et malesuada";
const interiordata = [
    {
        interiordetail: "Donec vitae odio quis nisl dapibus malesuada"
    },
    {
        interiordetail: "Donec vitae odio quis nisl dapibus malesuada"
    },
    {
        interiordetail: "Donec vitae odio quis nisl dapibus malesuada"
    },
    {
        interiordetail: "Donec vitae odio quis nisl dapibus malesuada"
    }
]
const interiorbtn = "Explore";

const Interior = () => {
    return (
        <section className="container-fluid interior-sec">
            <div className="container interdiv">
                <div className="row">
                    <div className=" col-12 col-lg-7">
                        <div className="row ">
                            <img src={interiorimg1} alt="" className="col-7 interiorimg1 rounded-5 p-0" />
                            <div className="col-5 ">
                                <img src={interiorimg2}alt="" className="rounded-5"/>
                                <img src={interiorimg3} alt=""  className="interiorimg3 rounded-5"/>
                            </div>
                        </div>
                    </div>
                    <div className=" col-12 col-lg-5 int-div">
                        <h3 className="interiorheading">{interiorheading}</h3>
                        <p className="interiorpara">{interiorpara}</p>
                        <ul className="row ints-sec">
                            {interiordata.map((interiordata, index) => (
                                <li key={index} className="col-6 interiordetail ">{interiordata.interiordetail}</li>
                            ))}
                        </ul>
                         <nav className="interior-explore">
                        <a href="" className="interiorbtn">{interiorbtn}</a>
                    </nav>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Interior;

