import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import java from '../../assets/java.png'
import database from '../../assets/database.png'


function About() {
  return (
    <div id="about">

        <div className="leftabout">

           <div className="circles">

            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
           



           </div>


           {/* detais */}


            <div className="aboutdetails">

              <div className="personalinfo">
                <h1>Personal Info</h1>
                <ul>

                    <li>
                      <span>Name</span>:CHANDAN SWAIN
                    </li>
                    <li>
                      <span>AGE</span>:23
                    </li>
                    <li>
                      <span>GENDER</span>:MALE
                    </li>
                    <li>
                      <span>LANGUAGE</span>:ENGLISH,HIND,ODIA
                    </li>

                </ul>

              </div>

               <div className="education">
                <h1>Education</h1>
                <ul>

                    <li>
                      <span>Degree</span>:Master of Computer Applications (MCA)
                    </li>
                    <li>
                      <span>Institution Name</span>:Gandhi Institute for Techonology
                    </li>
                    <li>
                      <span>Duration</span>:2023-2025
                    </li>
                    

                </ul>

              </div>
               <div className="skills">
                <h1>Skills</h1>
                <ul>

                    <li>
                      <span>FRONTEND</span>:Html , Css , Java Script , React ,Tailwind Css ,Bootstrap
                    </li>
                    <li>
                      <span>BACKEND</span>:JAVA ,Node.js(learning)
                    </li>
                    <li>
                      <span>DATABASE</span>: MySQL,MongoDB(learning)
                    </li>
                    <li>
                      <span>TOOL</span>:Git, GitHub,VS Code,MySQL
                    </li>

                </ul>

              </div>
               

            </div>




        </div>



        <div className="rightabout">

          <Card title="MERN STACK WEB DEVLOPER" image={mern}/>
           <Card title="JAVA" image={java}/>
            <Card title="DATABASE"image={database}/>



        </div>
      


    </div>
  )
}

export default About
