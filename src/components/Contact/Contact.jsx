import React from 'react'
import "./Contact.css"
import contact from "../../assets/contact.png"

function Contact() {
  return (
    <div id="contact">
        {/* <h1>CONTACT</h1> */}
        <div className="leftcontact">

            <img src={contact} alt="" />

        </div>


        <div className="rightcontact">


            <form action="https://formspree.io/f/mqaygqpj" method="post">
               
                <input name= "User name "type="text" placeholder='Enter your name' />
                <input type="Email" placeholder='Enter your Email'/>
                <textarea name="Message" id="textarea"placeholder='Message me'rows="3"></textarea>
                <input type="Submit" name="" id="btn" value="Submit"/>
            </form>



        </div>

      
    </div>
  )
}

export default Contact
