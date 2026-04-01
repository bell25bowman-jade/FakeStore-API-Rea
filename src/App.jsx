import { Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage";
import ProductsPage from "./components/ProductsPage";
import CreateProductForm from "./components/CreateForm";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/create" element={<CreateProductForm />} />
      </Routes>
    </>
  );
}

export default App;
