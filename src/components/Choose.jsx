import React from "react";
import "./Choose.css";

const chooseheading = "Why Choose Us";
const choosepara = "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.";
const choosedata = [
    {
        chooseimg: "bi bi-truck",
        choosename: "Fast & Free Shipping",
        choosedetail: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
    {
        chooseimg: "bi bi-bag-check",
        choosename: "Easy to Shop",
        choosedetail: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
    {
        chooseimg: "bi bi-x-circle-fill",
        choosename: "24/7 Support",
        choosedetail: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
    {
        chooseimg: "bi bi-repeat",
        choosename: "Hassle Free Returns",
        choosedetail: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    }
]
const mainchooseimg = "/Images/Illustration/imgi_12_why-choose-us-img (1).jpg";

const Choose = () => {
    return (
        <section className="container-fluid choose-sec">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-12 col-lg-7 choosehead">
                        <h3 className="chooseheading">{chooseheading}</h3>
                        <p className="choosepara">{choosepara}</p>

                        <div className="row">
                            {choosedata.map((choosedata, index) => (
                                <figure className="col-6 choose-divs">
                                    <i className={choosedata.chooseimg}></i>
                                    <figcaption>
                                        <h5>{choosedata.choosename}</h5>
                                        <p>{choosedata.choosedetail}</p>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                    <div className="col-12 col-md-12 col-lg-5">
                        <img src={mainchooseimg} alt="" className="mainchooseimg"/>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Choose;
