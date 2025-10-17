import React from "react";
import "./Recent.css";

const recentheading = "Recent Blog";
const recentview = "View All Posts";
const recentdata = [
    {
        recentimg: "/Images/Illustration/recent-1.jpg",
        recentpara: "First Time Home Owner Ideas by Kristin Watson on Dec 19, 2021"
    },
    {
        recentimg: "/Images/Illustration/recent-2.jpg",
        recentpara: "How To Keep Your Furniture Clean by Robert Fox on Dec 15, 2021"
    },
    {
        recentimg: "/Images/Illustration/recent-3.jpg",
        recentpara: "Small Space Furniture Apartment Ideas by Kristin Watson on Dec 12, 2021"
    }
]

const Recent = () => {
    return (
        <section className="container-fluid recent-div">
            <div className="container">
                <div className="row">
                    <h3 className="recentheading col-md-9">{recentheading}</h3>
                    <nav className="col-md-3">
                        <a href="" className="recentview ">{recentview}</a>
                    </nav>
                </div>
                <div className="row">
                    {recentdata.map((recentdata, index) => (
                        <figure key={index} className="recentdata col-md-4">
                            <img src={recentdata.recentimg} alt="" />
                            <figcaption>
                                <p>{recentdata.recentpara}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Recent;