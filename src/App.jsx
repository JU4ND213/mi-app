import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Perfil from "./pages/Perfil";
import Config from "./pages/Config";
import "./App.css";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <BrowserRouter>
      {/* BOTÓN HAMBURGUESA (solo visible en móvil) */}
      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <div className="container">
        {/* SIDEBAR */}
        <div className={`sidebar ${open ? "active" : ""}`}>
          <Sidebar />
        </div>

        {/* CONTENIDO */}
        <div className="content" onClick={() => setOpen(false)}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/config" element={<Config />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;