import React from 'react'
import Card from '../Card/Card'
import "./Project.css"
import shoe_image from '../../assets/shoe_image.png'
import food from '../../assets/food.png'
import ecommerce from '../../assets/ecommerce.png'
import miniproject from '../../assets/miniproject.png'


function Project() {
  return (
    <div id="project">
        <h1>PROJECT</h1>
        <div className="slider">
            <Card title="Landing Page" image={shoe_image}/>
            <Card title="Food Delivery Website"image={food}/>
            <Card title="E-commerce platforms" image={ecommerce}/>
            <Card title="Mini projects" image={miniproject}/>
        </div>
      
    </div>
  )
}

export default Project
