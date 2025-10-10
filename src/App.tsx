import "./App.css";
import Layout from "./layouts/layout";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import InvoiceDashboard from "./pages/InvoiceDashboard";
import PanierDashboard from "./pages/PanierDashboard";
import ParameterDashboard from "./pages/ParameterDashboard";
import ProductsDashboard from "./pages/ProductsDashboard";
import OrdersDashboard from "./pages/OrdersDashboard";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="factures" element={<InvoiceDashboard />} />
            <Route path="panier" element={<PanierDashboard />} />
            <Route path="parametres" element={<ParameterDashboard />} />
            <Route path="commandes" element={<OrdersDashboard />} />
            <Route path="produits" element={<ProductsDashboard />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
