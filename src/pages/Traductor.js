import { useState } from "react";

function Traductor() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  const unidades = [
    "", "uno", "dos", "tres", "cuatro", "cinco",
    "seis", "siete", "ocho", "nueve"
  ];

  const especiales = [
    "diez", "once", "doce", "trece", "catorce", "quince"
  ];

  const decenas = [
    "", "", "veinte", "treinta", "cuarenta",
    "cincuenta", "sesenta", "setenta",
    "ochenta", "noventa"
  ];

  const convertir = () => {
    let n = parseInt(numero);

    if (n === 1000) {
      setResultado("mil");
      return;
    }

    if (n < 10) {
      setResultado(unidades[n]);
    } else if (n >= 10 && n < 16) {
      setResultado(especiales[n - 10]);
    } else if (n < 20) {
      setResultado("dieci" + unidades[n - 10]);
    } else if (n === 20) {
      setResultado("veinte");
    } else if (n < 30) {
      setResultado("veinti" + unidades[n - 20]);
    } else if (n < 100) {
      let d = Math.floor(n / 10);
      let u = n % 10;
      setResultado(decenas[d] + (u !== 0 ? " y " + unidades[u] : ""));
    } else if (n < 1000) {
      let c = Math.floor(n / 100);
      let resto = n % 100;

      let centenas = [
        "", "ciento", "doscientos", "trescientos",
        "cuatrocientos", "quinientos",
        "seiscientos", "setecientos",
        "ochocientos", "novecientos"
      ];

      if (n === 100) {
        setResultado("cien");
      } else {
        let texto = centenas[c];

        if (resto > 0) {
          texto += " " + (resto < 30
            ? (resto < 10 ? unidades[resto] :
              resto < 16 ? especiales[resto - 10] :
              resto < 20 ? "dieci" + unidades[resto - 10] :
              resto === 20 ? "veinte" :
              "veinti" + unidades[resto - 20])
            : decenas[Math.floor(resto / 10)] +
              (resto % 10 !== 0 ? " y " + unidades[resto % 10] : "")
          );
        }

        setResultado(texto);
      }
    } else {
      setResultado("Número fuera de rango");
    }
  };

  return (
    <div>
      <h1>Traductor de Números</h1>
      <input
        type="number"
        placeholder="1 - 1000"
        onChange={(e) => setNumero(e.target.value)}
      />
      <button onClick={convertir}>Convertir</button>
      <h2>{resultado}</h2>
    </div>
  );
}

export default Traductor;