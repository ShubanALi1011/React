import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Form from './components/Form'

function App() {
  const [name, setName] = useState("")

  return (
   <div className='container'>
    <div id="headi">
        <h3>State Lifting in React</h3>
    </div>
    <div className='fields'>
      <Form fieldNo="Field 1" name={name} setName={setName}/>
      <div id="line"></div>
      <Form fieldNo="Field 2" name={name} setName={setName}/>
    </div>
   </div>
  )
}

export default App
