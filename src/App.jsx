import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Profil from "./Profil";
import Notfound from "./Notfound";

import Navbar from "./Navbar";

function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  );
}

export default App;
