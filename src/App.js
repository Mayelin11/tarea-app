import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Sumadora from "./pages/Sumadora";
import Traductor from "./pages/Traductor";
import Tabla from "./pages/Tabla";
import Experiencia from "./pages/Experiencia";

function App() {
  return (
    <Router>
      <div>
        <nav style={{ background: "#333", padding: "10px" }}>
          <h2 style={{ color: "blue" }}>Mi Aplicación</h2>
          
          <ul style={{ listStyle: "none", display: "flex", gap: "15px" }}>
            <li><Link style={{ color: "white" }} to="/">Inicio</Link></li>
            <li><Link style={{ color: "white" }} to="/sumadora">Sumadora</Link></li>
            <li><Link style={{ color: "white" }} to="/traductor">Traductor</Link></li>
            <li><Link style={{ color: "white" }} to="/tabla">Tabla</Link></li>
            <li><Link style={{ color: "white" }} to="/experiencia">Experiencia</Link></li>
          </ul>
        </nav>

        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sumadora" element={<Sumadora />} />
            <Route path="/traductor" element={<Traductor />} />
            <Route path="/tabla" element={<Tabla />} />
            <Route path="/experiencia" element={<Experiencia />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
