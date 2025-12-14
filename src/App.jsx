import React from "react";
import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import "./Navbar.css";   // same CSS works
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Snacks from "./Snacks";
import Desserts from "./Desserts";
import Drinks from "./Drinks";
import Cart from "./Cart";
import Home from "./Home";
import { ToastContainer, toast } from 'react-toastify';
import Orders from "./Orders";
import { useSelector } from "react-redux";
import Login from "./Login";
import Profile from "./Profile";
import RegistrationForm from "./RegistrationForm";
import "react-toastify/dist/ReactToastify.css";


function App() {

  let cartItems=useSelector((globalState)=>globalState.cart);


  return (
    <>
    <ToastContainer/>
    <BrowserRouter>
      <nav className="pro-navbar">

  {/* Logo */}
  <div className="pro-logo">
    <Link to="/">FoodStore</Link>
  </div>

  {/* Menu Items */}
  <ul className="pro-menu">

    <li><Link to="/veg"><span role="img">🥦</span> Veg</Link></li>
    <li><Link to="/nonveg"><span role="img">🍗</span> Non-Veg</Link></li>
    <li><Link to="/snacks"><span role="img">🍿</span> Snacks</Link></li>
    <li><Link to="/desserts"><span role="img">🍰</span> Desserts</Link></li>
    <li><Link to="/drinks"><span role="img">🥤</span> Drinks</Link></li>
  </ul>

  {/* Right Icons */}
  <div className="pro-right">
    <Link to="/cart" className="pro-cart">
      <FaShoppingCart size={24} />
      <span className="pro-cart-count">{cartItems.length}</span>
    </Link>

    <Link to="/profile" className="pro-profile">
      <FaUser size={24} />
    </Link>

    <Link to="/login" className="login-btn">Login</Link>
  </div>

</nav>



      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/veg" element={<Veg/>} />
        <Route path="/nonveg" element={<Nonveg/>}/>
        <Route path="/snacks" element={<Snacks/>} />
        <Route path="/desserts" element={<Desserts/>} />
        <Route path="/drinks" element={<Drinks/>} />
        <Route path="/order" element={<Orders/>} />
        {/* <Route path="/offers" element={<h1>Offers Page</h1>} /> */}
        <Route path="/cart" element={<Cart/>} />
        <Route path="/profile" element={<Profile />}/>   
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<RegistrationForm/>} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
