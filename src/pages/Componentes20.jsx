import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useState } from "react";
import React from "react";
import "../App.css"


//Botones
import BotonAzul from "../components/Botones/BotonAzul.jsx";
import BotonGris from "../components/Botones/BotonGris.jsx";

//Inputs de texto
import InputNombre from "../components/Inputs-texto/InputNombre.jsx";
import InputApellido from "../components/Inputs-texto/InputApellido.jsx";

//Select (lista desplegables)
import SplitButtonWithThreeOptions from "../components/Lista-desplegable/SplitButton.jsx";
import SingleButtonTwo from "../components/Lista-desplegable/SingleButtonTwo.jsx";

//Checkboxes
import CheckBoxSimple from "../components/Checkboxes/CheckBoxSimple.jsx";
import CheckBoxSuccess from "../components/Checkboxes/CheckBoxSucces.jsx";

//Radio buttons
import RadioOption1 from "../components/RadioButtons/RadioButton1.jsx";
import RadioOption2 from "../components/RadioButtons/RadioOption2.jsx";

//Alertas
import AlertSuccess from "../components/Alertas/Alert1.jsx";
import AlertWithIcon from "../components/Alertas/AlertWithIcon.jsx";
//Imagen de icono
import exclamationIcon from "../assets/react.svg";

//Cards
import CardHeader from "../components/Cards/CardHeader.jsx";
import CardImage from "../components/Cards/CardImage.jsx";
//Imagen tarjeta
import imagenLogo from "../assets/hero.png";

//Progress bars
import ProgressBarBasic from "../components/ProgressBars/ProgressBarBasic.jsx";
import ProgressBarAnimated from "../components/ProgressBars/ProgressBarAnimated.jsx";

//Badges
import BadgeRedondo from "../components/Badges/BagdeRedondo.jsx";
import BadgeStatus from "../components/Badges/BadgeStatus.jsx";

//Formularios
import UserForm from "../components/Formularios/UserForm.jsx";
import ContactForm from "../components/Formularios/ContactForm.jsx";

function Componentes() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [recibirPromociones, setRecibirPromociones] = useState(false);
  const [genero, setGenero] = useState("");

  return (
    <div className="container-fluid py-4" style={{ background: "#f5f7fa" }}>
      
    
      <div className="mb-4 text-center">
        <h2 className="fw-bold text-danger">Dashboard UI</h2>
        <p className="text-muted">Componentes personalizados</p>
      </div>

      <div className="row g-4">


        <div className="col-lg-4">

          {/* BOTONES */}
          <div className="card shadow-sm p-3 mb-3">
            <h6 className="fw-bold text-danger">Acciones</h6>
            <div className="d-flex gap-2 mt-2">
              <BotonAzul titulo="Aceptar" accion={() => alert("OK")} />
              <BotonGris titulo="Cancelar" accion={() => alert("Cancel")} />
            </div>
          </div>

     
          <div className="card shadow-sm p-3 mb-3">
            <h6 className="fw-bold text-danger">Datos</h6>
            <InputNombre
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <InputApellido
              placeholder="Apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
            />
          </div>

    
          <div className="card shadow-sm p-3">
            <h6 className="fw-bold text-danger">Preferencias</h6>

            <SingleButtonTwo titulo="Opciones" option1="A" option2="B" />
            <SplitButtonWithThreeOptions titulo="Más" option1="1" option2="2" option3="3" />

            <CheckBoxSimple
              label="Aceptar términos"
              checked={aceptaTerminos}
              onChange={(e) => setAceptaTerminos(e.target.checked)}
            />

            <CheckBoxSuccess
              label="Recibir promos"
              checked={recibirPromociones}
              onChange={(e) => setRecibirPromociones(e.target.checked)}
            />

            <RadioOption1
              label="Masculino"
              name="g"
              checked={genero === "m"}
              onChange={() => setGenero("m")}
            />
            <RadioOption2
              label="Femenino"
              name="g"
              checked={genero === "f"}
              onChange={() => setGenero("f")}
            />
          </div>
        </div>

        
        <div className="col-lg-4">

       
          <div className="card shadow-sm p-3 mb-3">
            <h6 className="fw-bold text-danger">Notificaciones</h6>
            <AlertSuccess titulo="Todo correcto" />
            <AlertWithIcon titulo="Revisa esto" icono={exclamationIcon} />
          </div>

        
          <div className="card shadow-sm p-3">
            <h6 className="fw-bold text-danger">Rendimiento</h6>

            <ProgressBarBasic label="Servidor" ahora={75} color="danger" />
            <ProgressBarBasic label="Disco" ahora={40} color="primary" />
            <ProgressBarAnimated ahora={90} color="success" />
          </div>
        </div>

      
        <div className="col-lg-4">

       <div className="card shadow-sm p-3 mb-3">
            <CardImage texto="Logo" imagen={imagenLogo} />
          </div>

          <div className="card shadow-sm p-3 mb-3">
            <CardHeader
              encabezado="Acción"
              titulo="Ejecutar tarea"
              texto="Haz algo aquí"
              textoBoton="Go"
            />
          </div>


          <div className="card shadow-sm p-3">
            <h6 className="fw-bold text-danger">Tecnologías</h6>
            <BadgeRedondo texto="React" color="info" />
            <BadgeRedondo texto="Bootstrap" color="primary" />
            <BadgeStatus texto="Node" status="warning" />
          </div>
        </div>

        <div className="col-12">
          <div className="card shadow p-4 mt-3">
            <h5 className="text-center mb-3">Formulario</h5>
            <UserForm onSubmit={() => alert("Enviado")} />
          </div>
        </div>

        <div className="col-12">
          <div className="card shadow-lg p-4 mt-3 text-center">
            <h4>Contacto</h4>
            <ContactForm
              titulo="Escríbenos"
              descripcion="Te respondemos pronto"
              textoBoton="Enviar"
              alEnviar={(datos) =>
                alert(`Hola ${datos.nombre}`)
              }
            />
          </div>
        </div>

      </div>
    </div>
  );
}
export default Componentes