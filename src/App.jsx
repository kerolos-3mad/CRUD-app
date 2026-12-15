// import './App.css'
import SideBar from "./components/SideBar";
import Navbar from './components/Navbar'
import ProductDetails from "./pages/ProductDetails";
import Product from "./pages/Product";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Homepage";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

function App() {
  return (
    <div className="app">
      <Navbar />

      <div className="row">
        <div className="sidebar col-2">
          <SideBar />
        </div>

        <div className="productDetails col-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<Product />} />
            <Route path="/products/add" element={<AddProduct />} />
            <Route path="/products/:productID" element={<ProductDetails />} />
            <Route path="/products/:productId/edit" element={<EditProduct />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App;
