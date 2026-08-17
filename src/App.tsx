import { Navigate, Route, Routes } from "react-router-dom";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Lookbook } from "./pages/Lookbook";
import { Product } from "./pages/Product";
import { Shop } from "./pages/Shop";

export default function App() {
  return (
    <div className="min-h-dvh bg-plaster text-ink">
      <Header />
      <CartDrawer />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
