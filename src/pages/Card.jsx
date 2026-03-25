import React from "react";

const ProfileCard = ({ nombre, edad, profesion, ciudad, fotoUrl }) => {
  const defaultFoto = "https://via.placeholder.com/150";

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      
      <div 
        className="d-flex shadow rounded-4 overflow-hidden bg-white"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        
        {/* Imagen lateral */}
        <div style={{ width: "40%" }}>
          <img
            src={fotoUrl || defaultFoto}
            alt={nombre}
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Contenido */}
        <div className="p-4 d-flex flex-column justify-content-between" style={{ width: "60%" }}>
          
          <div>
            <h5 className="fw-bold mb-1">{nombre}</h5>
            
            <span className="badge bg-dark mb-3">
              {profesion}
            </span>

            <div className="small text-muted">
              <p className="mb-1"> {edad} años</p>
              <p className="mb-0"> {ciudad}</p>
            </div>
          </div>

          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-dark btn-sm flex-fill rounded-pill">
              Ver
            </button>
            <button className="btn btn-outline-secondary btn-sm flex-fill rounded-pill">
              Mensaje
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfileCard;