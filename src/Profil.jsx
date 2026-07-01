import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profil() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      <h1>Halaman Profil</h1>
      <p>Nama : {user}</p>
      <button onClick={() => setUser("Reza")}>Ganti ke Reza</button>
    </div>
  );
}

export default Profil;
