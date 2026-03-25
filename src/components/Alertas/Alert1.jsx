import React from "react"

const AlertSuccess = ({titulo}) => {
  return (
    <div className="alert alert-success" role="alert">
      {titulo}
    </div>
  );
};

export default AlertSuccess;
