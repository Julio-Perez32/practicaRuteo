import React from "react";

const InputTexto = ({texto, type, value, onChange}) => {
    return(
        <div>
            <label >{texto}</label>
            <input type={type} value={value} onChange={onChange}/>
        </div>
    )
}

export default InputTexto