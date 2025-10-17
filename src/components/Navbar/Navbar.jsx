import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <>

      <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container ">
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse d-flex justify-content-between align-items-center">
            <NavLink className="navbar-brand text-white" to="">
              <h2>Start Framework</h2>
            </NavLink>

            <div className="d-flex">
              <NavLink className="nav-link text-white px-3 py-2" to="about"><h4>About</h4></NavLink>
              <NavLink className="nav-link text-white px-3 py-2" to="portfolio"><h4>Portfolio</h4></NavLink>
              <NavLink className="nav-link text-white px-3 py-2" to="contact"><h4>Contact</h4></NavLink>
            </div>
          </div>

        </div>
      </nav>




    </>
  )
}
