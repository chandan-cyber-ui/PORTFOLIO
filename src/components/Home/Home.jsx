import React from 'react'
import "./Home.css"
<img src="/Images/man.png" alt="Man" />
import { Typewriter } from 'react-simple-typewriter';
import man from "../../assets/man.png"


function Home() {
  return (
    <div id="home">
      {/* content */}
      <div className="lefthome">
            <div className="details">

                
                      <div className="line1">I'M</div>
                      <div className="line2">CHANDAN SWAIN</div>
                      <div className="line3">
                                 <Typewriter
                                 words={[' Web Developer', 'React Developer', 'Software Developer' ,'UI/UX Developer']}
                                  loop={0}
                                  cursor
                                  cursorStyle='_'
                                  typeSpeed={70}
                                  deleteSpeed={50}
                                  delaySpeed={1000}
                                />

                      </div>

                      <button>Hire Me</button>


            </div>

      </div>


      {/* image  */}
      <div className="righthome">
            <img src={man} alt="Man" />
      </div>
      
    </div>
  )
}

export default Home
