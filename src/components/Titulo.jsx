// Importa o React (não obrigatório em versões modernas, mas bom para clareza)
import React from "react";

// Componente Titulo
// Recebe a prop "texto" e mostra dentro de um <h1>
export default function Titulo({ texto }) {
  return <h1 style={{ textAlign: "center", marginBottom: "30px" }}>{texto}</h1>;
}