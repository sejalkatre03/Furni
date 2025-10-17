import React from "react"
import "./ContactMsg.css";

const Msgdata = [
    {
        Msgicon: "bi bi-geo-alt",
        Msgname: "43 Raymouth Rd. Baltemoer, London 3910"
    },
    {
        Msgicon: "bi bi-envelope",
        Msgname: "info@yourdomain.com"
    },
    {
        Msgicon: "bi bi-telephone",
        Msgname: "+1 294 3925 3939"
    }
]
const contactname = "First Name";
const contactlastname = "Last Name";
const conatctmail = "Email address";
const contactmsgs = "Message";
const contactbtn = "Send Message";


const ContactMsg = () => {
    return (
        <section className="container-fluid conatct-div">
            <div className="container">
                <div className="row">
                        {Msgdata.map((Msgdata, index) => (
                            <figure key={index} className="d-flex gap-4 Msgdiv1 col-12 col-md-4" >
                                <i className={Msgdata.Msgicon}></i>
                                <figcaption>
                                    <p>  {Msgdata.Msgname}</p>
                                </figcaption>
                            </figure>

                        ))}
                </div>
                <div className="row sectorcontact">
                    <div className="col-md-6">
                        <label className="d-block">{contactname}</label>
                        <textarea name="First Name" id="" className="rounded-4 contact1"></textarea>
                    </div>
                    <div className="col-md-6">
                        <label className="d-block ">{contactlastname}</label>
                        <textarea name="Last Name" id=""  className="rounded-4 contact1"></textarea>
                    </div>
                    <div>
                        <label className="d-block">{conatctmail}</label>
                        <textarea name="Email Address" id=""  className="rounded-4 contact2"></textarea>
                    </div>
                    <div className="form-group">
                        <label className="d-block">{contactmsgs}</label>
                        <textarea rows="5" name="message"  className="rounded-4 contact2"></textarea>
                    </div>
                    <button type="button" className="contactbtn">{contactbtn}</button>
                </div>
            </div>
        </section>
    )
}

export default ContactMsg;