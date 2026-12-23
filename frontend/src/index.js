import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom"; 
import './index.css';
import HomePage from './Landing_Page/home/HomePage';
import Signup from "./Landing_Page/signup/Signup";
import About from "./Landing_Page/about/AboutPage";
import Product from "./Landing_Page/products/ProductPage";
import Pricing from "./Landing_Page/pricing/PricingPage";
import Support from "./Landing_Page/support/SupportPage";
import Navbar from "./Landing_Page/Navbar";
import Footer from "./Landing_Page/Footer";
import Notfound from './Landing_Page/Notfoun';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>} ></Route>
      <Route path='/signup' element={<Signup/>} ></Route>
      <Route path='/about' element={<About/>} ></Route>
      <Route path='/product' element={<Product/>} ></Route>
      <Route path='/pricing' element={<Pricing/>} ></Route>
      <Route path='/support' element={<Support/>} ></Route>
      <Route path='*' element={<Notfound/>}></Route>
    </Routes>
    <Footer/>
  </BrowserRouter>
);


