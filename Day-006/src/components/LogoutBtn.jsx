import React from 'react'
import './LogoutBtn.css'
const LogoutBtn = (props) => {
  return (
    <button className='btn' id="logout" onClick={()=> props.setLogin(false)}>Logout</button>
  )
}

export default LogoutBtn
