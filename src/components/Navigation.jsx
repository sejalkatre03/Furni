import React from "react";
import { NavLink, Link } from "react-router";
import "./Navigation.css";

const navname = "Furni.";
const NavData = [
    {
        path: "/",
        label: "Home"
    },
    {
        path: "/Shop",
        label: "Shop"
    },
    {
        path: "/About",
        label: "About"
    },
    {
        path: "/Services",
        label: "Services"
    },
    {
        path: "/Contact",
        label: "Contact"
    }
]
const navicon = [
    {
        navicon1: "bi bi-person",
    },
    {
        navicon1: "bi bi-cart"
    }
]
const navlist = "bi bi-list";

const Navigation = () => {
    return (
        <section className="container-fluid nav-div">
            <div className="container d-none d-lg-block desktop-div">
                <div className="row ">
                    <div className="col-lg-4">
                        <h1>{navname}</h1>
                    </div>
                    <div className="col-lg-6">
                        <nav>
                            <ul className="nav">
                                {NavData.map((item, index) => (
                                    <li key={index} className="nav-item ">
                                        <Link className="nav-link" to={item.path}>{item.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                    <div className="col-lg-2">
                        <nav>
                            <ul className="d-lg-flex gap-5 navicon-div">
                                {navicon.map((navicon, index) => (
                                    <li key={index}><a href=""><i className={navicon.navicon1}></i></a></li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
            <div className="container d-lg-none mobile-div">
                <div className="row">
                    <div className="col-10">
                        <h1>{navname}</h1>
                    </div>
                    <div className="col-2">
                        <i class={navlist} data-bs-toggle="offcanvas" data-bs-target="#staticBackdrop" aria-controls="staticBackdrop">
                        </i>

                        <div class="offcanvas offcanvas-start" data-bs-backdrop="static" tabindex="-1" id="staticBackdrop" aria-labelledby="staticBackdropLabel">
                            <div class="offcanvas-header">
                                <h1 class="offcanvas-title" id="staticBackdropLabel">{navname}</h1>
                                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                            </div>
                            <div class="offcanvas-body">
                                <div>
                                    <ul className="nav">
                                        {NavData.map((item, index) => (
                                            <li key={index} className="nav-item ">
                                                <Link className="nav-link" to={item.path}>{item.label}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Navigation;