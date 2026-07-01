import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/home">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/profil">Profil</Link>
    </nav>
  );
}

export default Navbar;
