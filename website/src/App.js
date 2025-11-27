// src/App.js
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import "./pages/Cart.css";

import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Forget from "./pages/Forget";
import Logout from "./pages/Logout";
import Cart from "./pages/Cart";
import CakeBuilder from "./components/CakeBuilder/CakeBuilder";
import CakeCheckout from "./components/CakeBuilder/CakeCheckout";
import Success from "./pages/Success";   
import Cancel from "./pages/Cancel";     
import Summary from "./pages/Summary";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Orrders from "./pages/Orrders";


const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        {/* Header always visible */}
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<Forget />} />
          <Route path="/orders" element={<Orrders />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/custom-cake" element={<CakeBuilder />} />
          <Route 
            path="/checkout" 
            element={
              <Elements stripe={stripePromise}>
                <CakeCheckout />
              </Elements>
            } 
          />
          <Route path="/summary" element={<Summary />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
        </Routes>

        {/* Footer always visible */}
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
