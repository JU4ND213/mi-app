import { Link } from "react-router-dom";

function Menu() {
  return (
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/">Inicio</Link> |{" "}
      <Link to="/perfil">Perfil</Link> |{" "}
      <Link to="/config">Configuración</Link>
    </nav>
  );
}

export default Menu;