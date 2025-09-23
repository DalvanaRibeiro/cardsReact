import React from "react";

// Agora o componente recebe props (ex.: nome)
const MeuComponenteProps = ({ nome }) => {
  return (
    <div className="container">
      <h1>Olá, {nome}!</h1>
    </div>
  );
};

export default MeuComponenteProps;
