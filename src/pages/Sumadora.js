import { useState } from "react";

function Sumadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const sumar = () => {
    const suma = Number(num1) + Number(num2);
    setResultado(suma);
  };

  return (
    <div>
      <h2>Sumadora</h2>

      <input
        type="number"
        placeholder="Número 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Número 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={sumar}>Sumar</button>

      {resultado !== null && (
        <h3>Resultado: {resultado}</h3>
      )}
    </div>
  );
}

export default Sumadora;