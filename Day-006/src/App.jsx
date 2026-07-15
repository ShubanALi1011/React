import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LoginBtn from './components/LoginBtn'
import LogoutBtn from './components/LogoutBtn'

function App() {
  const [isLogin, setLogin] = useState(false)
  if(isLogin){
    return (
      <div className="container">
        <LogoutBtn setLogin={setLogin}/>
      </div>
    )
  }
  else{
    return(
      <div className="container">
        <LoginBtn setLogin={setLogin}/>
      </div>
    )
  }
}

export default App
