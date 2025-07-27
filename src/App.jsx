import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from "./pages/Login/Login"
import Signup from "./pages/Signup/Signup"
import Layout from "./components/Layout/Layout"
import Home from "./pages/Home/Home"
import ProductDetails from "./pages/ProductDetails/ProductDetails"
import Cart from "./pages/Cart/Cart"



function App() {
  const router=createBrowserRouter([
    {path:"/" ,element:<Layout/>,children:[
       {index: true ,element:<Home/>},
      {path:"/login",element:<Login/>},
    {path:"/signup", element:<Signup/>},
    {path:"product/:id" ,element:<ProductDetails/>},
    {path:"cart",element:<Cart/>}
   ]}
    
    
  ])
  
  return (
    <>
    <RouterProvider router={router }/>
     
    </>
  )
}

export default App
