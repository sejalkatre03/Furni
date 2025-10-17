import React from "react";
import "./EasyService.css";

const servicesdata = [
    {
        servicelogo: "bi bi-truck",
        servicename: "Fast & Free Shipping",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-bag",
        servicename: "Easy to Shop",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-x-circle-fill",
        servicename: "24/7 Support",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-repeat",
        servicename: "Hassle Free Returns",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-truck",
        servicename: "Fast & Free Shipping",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-bag",
        servicename: "Easy to Shop",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-x-circle-fill",
        servicename: "24/7 Support",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    },
     {
        servicelogo: "bi bi-repeat",
        servicename: "Hassle Free Returns",
        servicepar:"Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate."
    }


]


const EasyService=()=>{
    return(
        <section className="container-fluid service-sec">
            <div className="container">
                <div className="row">
                        {servicesdata.map((servicesdata,index)=>(
                            <figure key={index} className="col-6 col-lg-3 service-div">
                              <i className={servicesdata.servicelogo}></i>
                              <figcaption>
                                <h5>{servicesdata.servicename}</h5>
                                <p>{servicesdata.servicepar}</p>
                              </figcaption>
                            </figure>
                        ))}
                </div>
            </div>
        </section>
    )
}


export default EasyService;