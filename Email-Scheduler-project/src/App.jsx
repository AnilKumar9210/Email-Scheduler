import { useContext, useEffect, useState } from 'react'
import './App.css'
import Login from './Components/Login'
import Home from './Components/Home'
import { AppContext } from './Context/Context'
import { Routes,Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Compose from './Components/Emails/Compose'

function App() {

  const {isLogin} = useContext (AppContext);

  

  return (
    <div className='app'>
      <Routes>
        <Route path="/"  element={<Home/>}/>
        <Route path="/login"  element={<Login/>}/>
        <Route path='/compose' element={<Compose/>} />
      </Routes>
      <ToastContainer/>
    </div>
  )
}

export default App
