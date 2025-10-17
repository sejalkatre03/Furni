import React from "react";
import "./Team.css";

const teamheading = "Our Team";
const teamdata = [
    {
        teamfigure: "/Images/Illustration/imgi_9_person_1.jpg",
        teamname: "Lawson Arnold",
        teamdo: "CEO, Founder, Atty.",
        teampara: "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
        teamlearn: "Learn More"
    },
    {
        teamfigure: "/Images/Illustration/imgi_10_person_2.jpg",
        teamname: "Jeremy Walker",
        teamdo: "CEO, Founder, Atty.",
        teampara: "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
        teamlearn: "Learn More"
    },
    {
        teamfigure: "/Images/Illustration/imgi_11_person_3.jpg",
        teamname: "Patrik White",
        teamdo: "CEO, Founder, Atty.",
        teampara: "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
        teamlearn: "Learn More"
    },
    {
        teamfigure: "/Images/Illustration/imgi_12_person_4.jpg",
        teamname: "Kathryn Ryan",
        teamdo: "CEO, Founder, Atty.",
        teampara: "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
        teamlearn: "Learn More"
    }
]


const Team = () => {
    return (
        <section className="container-fluid team-sec">
            <div className="container">
                <div className="row">
                    <div>
                        <h3 className="teamheading">{teamheading}</h3>
                    </div>
                    <div className="row">
                        {teamdata.map((teamdata, index) => (
                            <figure key={index} className="col-12 col-md-6 col-lg-3 team-div">
                                <img src={teamdata.teamfigure} alt="" />
                                <figcaption>
                                    <h4 teamname>{teamdata.teamname}</h4>
                                    <p>{teamdata.teamdo}</p>
                                    <p>{teamdata.teampara}</p>
                                </figcaption>
                                <nav>
                                    <a href="">{teamdata.teamlearn}</a>
                                </nav>
                            </figure>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Team;