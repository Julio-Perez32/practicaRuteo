import React, { useState } from "react";
import InputTexto from "../components/Inputs-texto/Input.jsx";
import Boton from "../components/Botones/BotonAzul.jsx";

const StudentsForm = () => {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [carnet, setCarnet] = useState("");
  const [listadoEstudiantes, setListadoEstudiantes] = useState([]);

  const agregarEstudiante = () => {
    if (!nombre || !edad || !carnet) return;

    setListadoEstudiantes([
      ...listadoEstudiantes,
      { nombre, edad, carnet }
    ]);

    setNombre("");
    setEdad("");
    setCarnet("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div
        className="p-4 shadow rounded-4 bg-white"
        style={{ width: "100%", maxWidth: "500px" }}
      >

     
        <div className="mb-3">
          <h5 className="fw-bold mb-1">Registro</h5>
          <p className="text-muted small mb-0">Agregar estudiantes</p>
        </div>

        {/* Inputs en grid */}
        <div className="row g-2 mb-3">
          <div className="col-12">
            <InputTexto
              texto="Nombre completo"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="col-6">
            <InputTexto
              texto="Edad"
              type="number"
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
            />
          </div>

          <div className="col-6">
            <InputTexto
              texto="Carnet"
              type="text"
              value={carnet}
              onChange={(e) => setCarnet(e.target.value)}
            />
          </div>
        </div>

   
        <div className="d-grid mb-4">
          <Boton titulo="Guardar" accion={agregarEstudiante} />
        </div>

       
        <div className="d-flex flex-column gap-2">

          {listadoEstudiantes.length === 0 && (
            <p className="text-center text-muted small">
              Sin registros
            </p>
          )}

          {listadoEstudiantes.map((estudiante, index) => (
            <div
              key={index}
              className="p-3 rounded-3 d-flex justify-content-between align-items-center"
              style={{ background: "#f8fafc" }}
            >
              <div>
                <div className="fw-semibold">{estudiante.nombre}</div>
                <div className="small text-muted">
                  {estudiante.edad} años
                </div>
              </div>

              <span className="badge bg-dark">
                {estudiante.carnet}
              </span>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default StudentsForm;