import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🚀 Mi App</h2>

      <Link className="link" to="/">🏠 Inicio</Link>
      <Link className="link" to="/perfil">👤 Perfil</Link>
      <Link className="link" to="/config">⚙️ Configuración</Link>
    </div>
  );
}

export default Sidebar;