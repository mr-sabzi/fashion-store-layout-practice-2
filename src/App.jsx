import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./component/partial/Layout/Layout"


export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route index />
        </Routes>
      </Layout>
    </BrowserRouter> 
  )
}
