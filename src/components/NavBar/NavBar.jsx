import React from "react";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          Practica ruteo jeje
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" href="/">
                casa
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Componentes20">
                Componentes
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Card">
                Card
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Calculadora">
                Calculadora
              </a>
            </li>
            
            <li className="nav-item">
              <a className="nav-link" href="/lista">
                Lista de cosas por hacer
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/formularioS">
                Agregar estudiante
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;