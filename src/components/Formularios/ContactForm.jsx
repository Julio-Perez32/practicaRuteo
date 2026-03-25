import React, { useState } from "react";

const ContactForm = ({
  titulo = "Escríbenos",
  descripcion = "Te responderemos pronto",
  textoBoton = "Enviar",
  alEnviar
}) => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alEnviar ? alEnviar(formData) : console.log(formData);
  };

  return (
    <div className="d-flex justify-content-center">
      
      <div 
        className="p-4 shadow rounded-4 bg-white"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        
        <div className="mb-4 text-center">
          <h4 className="fw-bold">{titulo}</h4>
          <p className="text-muted small">{descripcion}</p>
        </div>

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">

          <div className="form-floating">
            <input
              type="text"
              name="nombre"
              className="form-control rounded-3"
              placeholder="Nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
            <label>Nombre completo</label>
          </div>

          <div className="form-floating">
            <input
              type="email"
              name="email"
              className="form-control rounded-3"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label>Correo electrónico</label>
          </div>

          <div className="form-floating">
            <select
              name="asunto"
              className="form-select rounded-3"
              value={formData.asunto}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar</option>
              <option value="Soporte">Soporte</option>
              <option value="Ventas">Ventas</option>
              <option value="Otro">Otro</option>
            </select>
            <label>Asunto</label>
          </div>

          <div className="form-floating">
            <textarea
              name="mensaje"
              className="form-control rounded-3"
              placeholder="Mensaje"
              style={{ height: "100px" }}
              value={formData.mensaje}
              onChange={handleChange}
              required
            ></textarea>
            <label>Mensaje</label>
          </div>

          <button 
            type="submit" 
            className="btn btn-dark w-100 rounded-3 fw-semibold mt-2"
          >
            {textoBoton}
          </button>

        </form>
      </div>
    </div>
  );
};

export default ContactForm;