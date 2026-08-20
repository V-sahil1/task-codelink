import { useState } from 'react'
import { BrowserRouter, Link, Routes,Route } from 'react-router-dom'
import Login from './componects/Login'
import Register from './componects/Register'


function App() {
  const [count, setCount] = useState(0)

  return (
  <BrowserRouter>
  <div className='bg-white'>
  <nav className='flex items-center justify-between w-full h-[60px] bg-gray-300 p-8'>
   <Link to="/">Home</Link>
   <Link to="/login">Login</Link>
   <Link to="/register">Register</Link>
  </nav>
  <Routes>
    <Route path="/" element={
      <div className='min-h-screen flex items-center justify-center'>Heyy</div>
    } />
    <Route path="/login" element={<Login/>
    } />
    <Route path="/register" element={
      <Register/>
    }/>


  </Routes>
  </div>
  </BrowserRouter>
  )
}

export default App
