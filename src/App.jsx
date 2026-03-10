import Header from "./components/Header/header";
import Footer from "./components/Footer/footer";
import Home from "./pages/home";
import Avizeler from "./pages/Avizeler/avizeLer";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="min-h-screen bg-bg text-body font-sans">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/avizeler" element={<Avizeler />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
