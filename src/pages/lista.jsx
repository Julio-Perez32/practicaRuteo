import React, { useState } from "react";
import InputTexto from "../components/Inputs-texto/Input.jsx";
import Boton from "../components/Botones/BotonAzul.jsx";

const listado = () => {
  const [tareas, setTareas] = useState("");
  const [listadoTareas, setListadoTareas] = useState([]);

  const agregarTarea = () => {
    if (tareas.trim() === "") return;
    setListadoTareas([...listadoTareas, tareas]);
    setTareas("");
  };

  const eliminarTarea = (index) => {
    const nuevoListado = listadoTareas.filter((_, i) => i !== index);
    setListadoTareas(nuevoListado);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div
        className="p-4 shadow rounded-4 bg-white"
        style={{ width: "100%", maxWidth: "420px" }}
      >

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Mis tareas</h5>
          <span className="badge bg-dark">{listadoTareas.length}</span>
        </div>


        <div className="d-flex gap-2 mb-4">
          <InputTexto
            texto="Escribe algo..."
            type="text"
            value={tareas}
            onChange={(e) => setTareas(e.target.value)}
          />
          <Boton titulo="+" accion={agregarTarea} />
        </div>


        <div className="d-flex flex-column gap-2">

          {listadoTareas.length === 0 && (
            <p className="text-muted text-center small">
              No hay tareas aún 
            </p>
          )}

          {listadoTareas.map((tarea, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center p-2 rounded-3"
              style={{ background: "#f1f5f9" }}
            >
              <span>{tarea}</span>

              <button
                onClick={() => eliminarTarea(index)}
                className="btn btn-sm btn-danger rounded-circle"
                style={{ width: "30px", height: "30px" }}
              >
                ✕
              </button>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default listado;