import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import logo from "./assets/logo.png";


function App() {
  const [count, setCount] = useState(0)

  return (
    <><h1>User Profile</h1>
    <div className='box'>
      <div className='img'>
      <img src={logo} alt="Logo" /> </div>
    <h1>Hayat Hussen</h1>
    <h3>Organization:GDG</h3>
    <h4> Work:Beginner Developer</h4>
    <h2>Contact</h2>
    <div className='contact'>
      <p>
        <i className="fa-solid fa-envelope"></i>
        hayathussen7742@gmail.com
      </p>

      <p>
        <i className="fa-solid fa-phone"></i>
        +251 900 774 203
      </p>

      <p>
        <i className="fa-brands fa-github"></i>
        github.com/hayathus
      </p>
    </div>
    </div></>
  
  )
}

export default App
