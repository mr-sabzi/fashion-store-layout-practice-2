import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./component/partial/Layout/Layout"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"
import SignUp from "./pages/SignUp"
import ProductDeatails from "./pages/ProductDeatails"
import ProductPage from "./pages/ProductPage"
import ShoppingCart from "./pages/shoppingCart"
import { SearchPage } from "./pages/SearchPage"
import ActiveTabProductDeatails from "./context/activetabproductdeatails/ActiveTabProductDeatails"



export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <ActiveTabProductDeatails>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/product/:id" element={<ProductDeatails />} />
            <Route path="/shoppingcart" element={<ShoppingCart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </ActiveTabProductDeatails>
      </Layout>
    </BrowserRouter>
  )
}



