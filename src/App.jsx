import Header from "./components/Header/header";
import Footer from "./components/Footer/footer";
import Home from "./pages/Home/home";
import Avizeler from "./pages/Avizeler/avizeLer";
import Aplikler from "./pages/Aplikler/aplikler";
import GaleriBosluguAvize from "./pages/GaleriBosluguAvize/galeriBosluguAvize";
import MasaLampasi from "./pages/MasaLampasi/masaLampasi";
import { Routes, Route } from "react-router-dom";
import TekliSarkitlar from "./pages/TekliSarkitlar/tekliSarkitlar";
import Lamaderler from "./pages/Lamaderler/lamaderler";
import Plafonyerler from "./pages/Plafonyerler/plafonyerler";
import AdminLogin from "./pages/Admin/adminLogin";
import Kampanyalar from "./pages/Kampanyalar/kampanyalar";
import AdminMain from "./pages/Admin/adminMain";
function App() {
  return (
    <div className="min-h-screen bg-bg text-body font-sans">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/avizeler" element={<Avizeler />} />
        <Route path="/galeri-boslugu-avize" element={<GaleriBosluguAvize />} />
        <Route path="/aplikler" element={<Aplikler />} />
        <Route path="/masa-lampasi" element={<MasaLampasi />} />
        <Route path="/tekli-sarkitlar" element={<TekliSarkitlar />} />
        <Route path="/lamaderler" element={<Lamaderler />} />
        <Route path="/plafonyerler" element={<Plafonyerler />} />
        <Route path="/admin/adminLogin26" element={<AdminLogin />} />
        <Route path="/admin/adminMain" element={<AdminMain />} />
        <Route path="/kampanyalar" element={<Kampanyalar />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
