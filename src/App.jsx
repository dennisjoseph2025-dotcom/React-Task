import {useState} from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState(true);
  const colorCng =()=>{
    setColor((clr) => !clr);
  }
  return (
    <div style={{backgroundColor:(color==true?"white":"black")}} id="div1">
      <button id="button" onClick={colorCng}>CLICK ME</button>
    </div>
  )
}

export default App
