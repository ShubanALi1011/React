import React from 'react'
import './Form.css'
const Form = (props) => {
  return (
    <div className='form-container'>
      <input type="text" onChange={(e)=> props.setName(e.target.value) }/>
      <div>
        <p id="para-head">Name State Variable Value {props.fieldNo}</p>
        <p id="para-res">{props.name}</p>
      </div>
    </div>
  )
}

export default Form
