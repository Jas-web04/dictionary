import React from 'react'
import BlackImage from "../images/logo-black.png"
import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
     <header>
        <nav className="nav-bar">
            <div className="logo">
                <img id="logo-img" src={BlackImage} alt="white-logo" />
            </div>

            <i className="ri-menu-line hamburger"></i>


            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/deposit">Deposit</Link>
                <Link to="/favorites">Favorites</Link>
                <Link to="/about">About</Link>

                <label className="switch">
                    <input type="checkbox" />
                    <span className="slider round"></span>
                    <i id="theme-icon" className="ri-moon-line"></i>
                </label>
            </div>
            
        </nav>
        <div className="nav-spacer"></div>
    </header>
  )
}
