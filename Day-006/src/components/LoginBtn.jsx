import React from 'react'
import './LoginBtn.css'

const LoginBtn = (props) => {
  return (
    <button className='btn' id="login" onClick={()=> props.setLogin(true)}>Login</button>
  )
}

export default LoginBtn
