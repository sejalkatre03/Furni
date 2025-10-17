import React from "react";
import "./Footer.css";

const footericon = "bi bi-envelope";
const footernewsletter = "Subscribe to Newsletter";
const footername = "Enter your Name";
const footermail = "Enter your Email";
const footericon2 = "bi bi-send";
const footerimg = "/Images/Illustration/imgi_20_sofa (1).png";
const footerlogo = "Furni.";
const footerpara = "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant";
const footersymbol = [
    {
        footsign: "bi bi-facebook",
    },
    {
        footsign: "bi bi-twitter-x",
    },
    {
        footsign: "bi bi-instagram",
    },
    {
        footsign: "bi bi-linkedin",
    }
]
const footerabout = ["About us", "Services", "Blog", "Contact us"];
const footerabout2 = ["Support", "Knowledge base", "Live chat"];
const footerabout3 = ["Jobs", "Our team", "Leadership", "Privacy Policy"];
const footerabout4 = ["Nordic Chair", "Kruzo Aero", "Ergonomic Chair"];
const footend = "Copyright ©2025. All Rights Reserved. — Designed with love by Untree.co Distributed By ThemeWagon";
const footpolicy = "Terms & condition";
const footprivacy = "Privacy Policy";


const Footer = () => {
    return (
        <section className="container-fluid foot-div">
            <div className="container">
                <div className="row">
                    <div className="col-8">
                        <div className="foot-sub">
                            <i className={footericon}></i>
                            <h5>{footernewsletter}</h5>
                        </div>
                        <div>
                            <input type={footername} placeholder="Enter your name" className="footername" />
                            <input type={footermail} placeholder="Enter your email" className="footermail" />
                            <button className="footericon2"><i className={footericon2}></i></button>
                        </div>
                    </div>
                    <div className="col-4">
                        <img src={footerimg} alt="" className="d-none d-lg-block footerimg" />
                    </div>
                    <div className="row footup">
                        <div className="footerlogo col-md-5">
                            <h3>{footerlogo}</h3>
                            <p>{footerpara}</p>
                            <div className="d-flex gap-3 footsign">
                                {footersymbol.map((footersymbol, index) => (
                                    <nav key={index}>
                                        <a href=""><i className={footersymbol.footsign}></i></a>
                                    </nav>
                                ))}
                            </div>
                        </div>
                        <div className="footsymbol row col-md-7">
                            <div className="col-6 col-md-3 p-0 footsign2 ">
                                {footerabout.map((footerabout, index) => (
                                    <ul key={index}>
                                        <li>{footerabout}</li>
                                    </ul>
                                ))}
                            </div>
                            <div className="col-6 col-md-3 p-0 footsign2 ">
                                {footerabout2.map((footerabout2, index) => (
                                    <ul key={index}>
                                        <li>{footerabout2}</li>
                                    </ul>
                                ))}
                            </div>
                            <div className="col-6 col-md-3 p-0 footsign2">
                                {footerabout3.map((footerabout3, index) => (
                                    <ul key={index}>
                                        <li>{footerabout3}</li>
                                    </ul>
                                ))}
                            </div>
                            <div className="col-6 col-md-3 p-0 footsign2">
                                {footerabout4.map((footerabout4, index) => (
                                    <ul key={index}>
                                        <li>{footerabout4}</li>
                                    </ul>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
                <div className="footerend">
                    <div>
                        <p className="footend">{footend}</p>
                    </div>
                    <div className="footpolicy d-flex gap-2">
                        <p>{footpolicy}</p>
                        <p>{footprivacy}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer;

