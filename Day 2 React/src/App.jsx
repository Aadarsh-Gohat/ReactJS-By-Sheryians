import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [vaar,fun]=useState("1 Aadarsh");

  const Magic=()=>{
    fun("2 Aman")
  }

  return (

    <div>
      
      
      
      <h1 className='text-3xl font-bold underline text-shadow-red-950 text-blue-500'> React Day {vaar}</h1>
      <p> Our Second day of react project </p>
      <button onClick={Magic}>Button Bro</button>
    </div>
     
  )
}

export default App
