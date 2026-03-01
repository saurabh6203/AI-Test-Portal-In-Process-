import React from 'react'
import "./Navbar.css";

const Navbar = () => {
    return (
        <div className='container'>
            <ul className="nav nav-tabs">
                <li className="nav-item">
                    <a className="nav-link danger" aria-current="page" href="/Home">Home</a>
                </li>
                <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false">Take Test</a>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#">Regualr Test</a></li>
                        <li><a className="dropdown-item" href="#">Job Oriented</a></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><a className="dropdown-item" href="#">Result</a></li>
                    </ul>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="/AboutUs">About Us</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href='ContactUs'>Contact Us</a>
                </li>
            </ul>

        </div>
    )
}

export default Navbar