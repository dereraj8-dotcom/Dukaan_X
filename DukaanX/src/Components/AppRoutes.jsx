import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Register from "./Register";
import Login from "./Login";
import Products from "./Products";
import Cart from "./Cart";
import Categories from "./Categories";
import Checkout from "./Checkout";
import Bill from "./Bill";
import About from "./About";
import Contact from "./Contact";
import OTPVerify from "./OTPVerify";

function AppRoutes(){
    return(
        <>
        <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/Products" element={<Products/>}></Route>
                  <Route path="/Cart" element={<Cart/>}></Route>
                      <Route path="/Categories" element={<Categories/>}></Route>
                      <Route path="/Checkout" element={<Checkout/>}></Route>
                      <Route path="/Bill" element={<Bill/>}></Route>
            <Route path="/Register" element={<Register/>}></Route>
            <Route path="/OTPVerify" element={<OTPVerify/>}></Route>
            <Route path="/Login" element={<Login/>}></Route>
            <Route path="/About" element={<About/>}></Route>
            <Route path="/Contact" element={<Contact/>}></Route>
        </Routes>
        </>
    );
}
export default AppRoutes;