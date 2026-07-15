import React from 'react'
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const handleClick = () =>{
      navigate('/about')
  } 
  return (
    <div>
      Home Page
      <br />
      <button onClick={handleClick}>
        Move to About
      </button>
      </div>
  )
}

export default Home