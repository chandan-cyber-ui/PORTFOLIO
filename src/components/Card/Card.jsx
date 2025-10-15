import React from 'react'
import './Card.css';
import mern from "../../assets/mern.png"


function Card({title,image}) {
  // console.log(image)
  return (
    <div className='card'>
        <h2>{title}</h2>
        <div className="hovercard">
            <img src={image} alt="" />
        </div>
      
    </div>
  )
}

export default Card
