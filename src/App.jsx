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
import TumUrunleri from "./pages/Admin/TümUrunleri";
import UrunleriYonet from "./pages/Admin/UrunleriYonet";
import UrunEkle from "./pages/Admin/UrunEkle";
import UrunleriYonetDuzenlemek from "./pages/Admin/UrunleriYonetDuzenlemek";
import ProtectedRoute from "./components/ProtectedRoute/protectedRoute"
import Search from "./pages/Search/search"
import Favorites from "./pages/Favorites/favorites";
import NormalAvizeler from "./pages/Avizeler/NormalAvizeler/normalAvizeler";
import LedAvizeler from "./pages/Avizeler/LedAvizeler/ledAvizeler";
import KristalAvizeler from "./pages/Avizeler/KristalAvizeler/kristalAvizeler";
import NotFound from "./pages/NotFound/notFound";
import Developer from "./pages/Developer/developer";
import { Analytics } from '@vercel/analytics/react';
function App() {
  return (
    <div className="min-h-screen bg-bg text-body font-sans">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Avizeler */}
        <Route path="/avizeler">
          <Route index element={<Avizeler />} />
          <Route path="normal-avizeler" element={<NormalAvizeler />} />
          <Route path="led-avizeler" element={<LedAvizeler />} />
          <Route path="kristal-avizeler" element={<KristalAvizeler />} />
        </Route>

        <Route path="/galeri-boslugu-avize" element={<GaleriBosluguAvize />} />
        <Route path="/aplikler" element={<Aplikler />} />
        <Route path="/masa-lampasi" element={<MasaLampasi />} />
        <Route path="/tekli-sarkitlar" element={<TekliSarkitlar />} />
        <Route path="/lamaderler" element={<Lamaderler />} />
        <Route path="/plafonyerler" element={<Plafonyerler />} />

        <Route path="/admin/adminLogin26" element={<AdminLogin />} />

        {/* Admin Panel */}
        <Route path="/admin/adminMain">
          <Route index element={
            <ProtectedRoute>
              <AdminMain />
            </ProtectedRoute>
          } />
          <Route path="TümÜrünleri" element={
            <ProtectedRoute>
              <TumUrunleri />
            </ProtectedRoute>
          } />
          <Route path="ÜrünleriYönet" element={
            <ProtectedRoute>
              <UrunleriYonet />
            </ProtectedRoute>
          } />
          <Route path="ÜrünleriYönet/duzeltmek/:id" element={
            <ProtectedRoute>
              <UrunleriYonetDuzenlemek />
            </ProtectedRoute>
          } />
          <Route path="ÜrünEkle" element={
            <ProtectedRoute>
              <UrunEkle />
            </ProtectedRoute>
          } />
        </Route>


        <Route path="/kampanyalar" element={<Kampanyalar />} />
        <Route path="/search" element={<Search />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/developer" element={<Developer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Analytics />
    </div >
  );
}

export default App;
