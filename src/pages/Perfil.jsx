import { useNavigate } from "react-router-dom";

function Perfil() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>👤 Perfil</h1>
      <button onClick={() => navigate(-1)}>⬅️ Volver</button>
    </div>
  );
}

export default Perfil;