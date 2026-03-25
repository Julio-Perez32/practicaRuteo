import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import StudentsForm from './pages/formStudent.jsx';

import ProfileCard from './pages/Card.jsx';
import React from 'react';
import NavBar from './components/NavBar/NavBar.jsx';
import Listado from './pages/lista.jsx';

import './App.css'
import Home from './pages/Home.jsx';
import Componentes from './pages/Componentes20.jsx';
import Calculadora from './pages/Calculadora.jsx';

function App() {

  return (
    <>
      <NavBar />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Componentes20" element={<Componentes />} />
          <Route path="/Card" element={<ProfileCard nombre={"pepesus"} edad={67} profesion={"Desarrollador de software"} ciudad={"San Salvador"} fotoUrl={"../src/assets/images.jpg"}/>} />
          <Route path="/Calculadora" element={<Calculadora />} />
          <Route path="/lista" element={<Listado />} />
          <Route path="/formularioS" element={<StudentsForm />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
