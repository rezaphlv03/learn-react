import { useContext } from "react";
import { UserContext } from "./UserContext";

function Home() {
  const { user } = useContext(UserContext);

  return (
    <div>
      <h1>Halaman Home</h1>
      <p>Halo, {user}!</p>
    </div>
  );
}

export default Home;
