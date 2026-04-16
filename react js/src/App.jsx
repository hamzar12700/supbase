import React, { useState } from 'react'
import Signup from "./Pages/Signup"
import { Route, Routes } from 'react-router-dom'
import Profile from './Pages/Profile'
import { Login } from './Pages/Login'

const App = () => {
  const [data, setData] = useState([])
  return (
    <div>
      <Routes>
        <Route path='/' element={<Signup setData={setData} />} />
        <Route path='/login' element={<Login setData={setData} />} />
        
        <Route path='/Profile' element={<Profile data={data} />} />
      </Routes>
    </div>
  )
}

export default App