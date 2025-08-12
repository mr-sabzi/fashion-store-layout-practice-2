import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./component/partial/Layout/Layout"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"
import SignUp from "./pages/SignUp"
import ProductDeatails from "./pages/ProductDeatails"
import Product from "./pages/Product"
import ShoppingCart from "./pages/shoppingCart"


export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product:id" element={<ProductDeatails />} />
          <Route path="/shoppingcart" element={<ShoppingCart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          {/* <Route path="*" element={<NotFound />} /> */}
          <Route path="/f" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
