import React, { useState } from "react";
import InputTexto from "../components/Inputs-texto/Input.jsx";
import BotonAzul from "../components/Botones/BotonAzul.jsx";

const Calculadora = () => {
  const [numero, setNumero] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const suma = () => setResultado(numero + numero2);
  const resta = () => setResultado(numero - numero2);
  const multiplicacion = () => setResultado(numero * numero2);
  const division = () => {
    if (numero2 !== 0) {
      setResultado(numero / numero2);
    } else {
      setResultado("Error");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div
        className="p-4 shadow rounded-4 bg-white"
        style={{ width: "100%", maxWidth: "420px" }}
      >

     
        <h4 className="text-center fw-bold mb-3">Mini Calculadora</h4>

      
        <div className="d-flex gap-2 mb-3">
          <InputTexto
            texto="Num 1"
            type="number"
            value={numero}
            onChange={(e) => setNumero(Number(e.target.value))}
          />

          <InputTexto
            texto="Num 2"
            type="number"
            value={numero2}
            onChange={(e) => setNumero2(Number(e.target.value))}
          />
        </div>

     
        <div
          className="d-grid gap-2 mb-4"
          style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          <BotonAzul titulo="+" accion={suma} />
          <BotonAzul titulo="-" accion={resta} />
          <BotonAzul titulo="×" accion={multiplicacion} />
          <BotonAzul titulo="÷" accion={division} />
        </div>

      
        <div
          className="text-end p-3 rounded-3"
          style={{ background: "#111827", color: "white" }}
        >
          <span className="small text-secondary">Resultado</span>
          <h3 className="mb-0">{resultado}</h3>
        </div>

      </div>
    </div>
  );
};

export default Calculadora;