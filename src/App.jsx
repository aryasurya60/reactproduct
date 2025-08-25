import React from 'react'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Addproducts from './components/Addproducts'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/add' element={<Addproducts/>}></Route>
      
      </Routes>
      
    </div>
  )
}

export default App
