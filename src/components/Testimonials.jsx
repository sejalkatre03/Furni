import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
    return (
        <section className="Testimonials-Title">
            <h1 className="text-center Testimonials-h1 ">Testimonials</h1>
            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item text-center active">
                        <div>
                            <p className="carousel-para">“Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer convallis volutpat dui quis scelerisque.”</p>
                        </div>
                        <figure>
                            <img className="Testimonials-userimg" src="/Images/Illustration/imgi_12_person_4.jpg" alt="" />
                            <figcaption>
                                <p className="UserName">Maria Jones</p>
                                <span className="User-position">CEO, Co-Founder, XYZ Inc.</span>
                            </figcaption>
                        </figure>
                    </div>
                    <div className="carousel-item">
                        <div>
                            <p className="carousel-para">“Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer convallis volutpat dui quis scelerisque.”</p>
                        </div>
                        <figure>
                            <img className="Testimonials-userimg" src="/Images/Illustration/imgi_12_person_4.jpg" alt="" />
                            <figcaption>
                                <p className="UserName">Maria Jones</p>
                                <span className="User-position">CEO, Co-Founder, XYZ Inc.</span>
                            </figcaption>
                        </figure>
                    </div>
                    <div className="carousel-item">
                        <div>
                            <p className="carousel-para">“Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer convallis volutpat dui quis scelerisque.”</p>
                        </div>
                        <figure>
                            <img className="Testimonials-userimg" src="/Images/Illustration/imgi_12_person_4.jpg" alt="" />
                            <figcaption>
                                <p className="UserName">Maria Jones</p>
                                <span className="User-position">CEO, Co-Founder, XYZ Inc.</span>
                            </figcaption>
                        </figure>
                    </div>
                </div>
                <button className="carousel-control-prev d-none d-md-block" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                    <i className="bi bi-chevron-left fs-1 text-dark"></i>
                    <span className="visually-hidden">Previous</span>
                </button>

                <button className="carousel-control-next d-none d-md-block" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                    <i className="bi bi-chevron-right fs-1 text-dark"></i>
                    <span className="visually-hidden">Next</span>
                </button>

            </div>
        </section>
    );
};

export default Testimonials;