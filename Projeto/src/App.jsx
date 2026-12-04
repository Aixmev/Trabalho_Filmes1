import { Routes, Route } from "react-router-dom";
import Header from "./componentes/Header";
import Footer from "./componentes/Footer";
import Home from "./paginas/Home";
import Catalogo from "./paginas/Catalogo";
import Busca from "./paginas/Busca";
import Detalhes from "./paginas/Detalhes";
import NaoEncontrada from "./paginas/NaoEncontrada";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/busca" element={<Busca />} />
          <Route path="/filme/:imdbId" element={<Detalhes />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
