import { useState } from 'react'
import RestaurantDeatilas from './screen/RestaurantDeatilas'
import Home from './screen/Home'
import Cart from './screen/Cart'
import { BrowserRouter,  Routes, Route } from 'react-router-dom';



function App() {
  return <Routes> 
    <Route path="/" element={<Home/>} />
    <Route path="/restaurant" element={<RestaurantDeatilas/>} />
    <Route path="/cart" element={<Cart/>} />
   
  
  </Routes>
}

export default App
