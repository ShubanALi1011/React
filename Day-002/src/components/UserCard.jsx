import React from 'react'
import "./UserCard.css"

const UserCard = (props) => {
  return (
    <div className='user-card'>
      <img id='card-img' src={props.picture} alt="" />
      <div className="content">
        <h3>{props.name}</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima aspernatur voluptates repellendus earum! Sit a, harum rerum placeat velit blanditiis.</p>
      </div>
    </div>
  )
}

export default UserCard
