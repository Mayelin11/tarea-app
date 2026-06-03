import { useState } from "react";

function Tabla() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState([]);

  const calcularTabla = () => {
    let num = parseInt(numero);
    let tabla = [];

    for (let i = 1; i <= 13; i++) {
      tabla.push(`${num} x ${i} = ${num * i}`);
    }

    setResultado(tabla);
  };

  return (
    <div>
      <h1>Tabla de Multiplicar</h1>

      <input
        type="number"
        placeholder="Ingresa un número"
        onChange={(e) => setNumero(e.target.value)}
      />

      <button onClick={calcularTabla}>Calcular</button>

      <ul>
        {resultado.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Tabla;