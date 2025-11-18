import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <img
                    src="https://lms.achieversit.com/assets/images/logo.png"
                    style={{ height: "40px", width: "100px", }}
                    alt=""
                />


                <Link className="navbar-brand" to="/">Navbar</Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">


                        <li className="nav-item">
                            <Link to="/colorchange" className="nav-link">Color</Link>
                        </li>


                        <li className="nav-item">
                            <Link to="/status" className="nav-link">status Box</Link>
                            
                        </li>
                        <li className="nav-item">
                            <Link to="/form" className="nav-link">contact</Link>
                            
                        </li>
                          <li className="nav-item">
                            <Link to="/list" className="nav-link">ToDo</Link>
                            
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
