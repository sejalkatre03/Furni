import React from "react";
import "./ShopChair.css"

const chair=[
    {
        chairimg:"/Images/Illustration/imgi_3_product-3.png",
        chairname:"Nordic Chair",
        chairprice:"$50.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_5_product-1.png",
        chairname:"Kruzo Aero Chair",
        chairprice:"$87.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_6_product-2 (2).png",
        chairname:"Ergonomic Chair",
        chairprice:"$45.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_3_product-3.png",
        chairname:"Nordic Chair",
        chairprice:"$80.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_5_product-1.png",
        chairname:"Kruzo Aero Chair",
        chairprice:"$78.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_6_product-2 (2).png",
        chairname:"Ergonomic Chair",
        chairprice:"$67.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_3_product-3.png",
        chairname:"Nordic Chair",
        chairprice:"$70.00"
    },
     {
        chairimg:"/Images/Illustration/imgi_5_product-1.png",
        chairname:"Kruzo Aero Chair",
        chairprice:"$56.00"
    }
]


const ShopChair=()=>{
    return(
        <section className="conatiner shopchair">
            <div className="container">
                <div className="row">
                        {chair.map((chair,index)=>(
                            <figure key={index}  className="col-12  col-md-4 col-lg-3 chair-sec">
                                <img src={chair.chairimg} alt="" />
                                <figcaption>
                                    <h5>{chair.chairname}</h5>
                                    <p>{chair.chairprice}</p>
                                </figcaption>
                            </figure>
                        ))}
                </div>
            </div>
        </section>
    )
}


export default ShopChair;