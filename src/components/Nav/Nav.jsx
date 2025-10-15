import React, { useRef } from "react";
import "./Nav.css";
import { Link } from "react-scroll";
import Chandan_Swain_MCA_2025P from "../../assets/Chandan_Swain_MCA_2025P.pdf";

function Nav() {
  let menu = useRef();
  let mobile = useRef();

  return (
    <div>
      <nav>
        <h1>PORTFOLIO</h1>
        <ul className="desktopmenu">
          <li>
            <Link
              to="home"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="about"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="project"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              Project
            </Link>
          </li>
          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              Contact
            </Link>
          </li>
          <li>
           <a 
  href={Chandan_Swain_MCA_2025P} 
  download="Chandan_Swain_MCA_2025P.pdf"
  style={{ textDecoration: 'none', color: 'white',  }}
>
  Resume
</a>

          </li>
        </ul>
        <div
          className="hamburger"
          ref={menu}
          onClick={() => {
            mobile.current.classList.toggle("activemobile");
          }}
        >
          <div className="ham"></div>
          <div className="ham"></div>
          <div className="ham"></div>
        </div>

        <ul className="mobilemenu" ref={mobile}>
          <li>
            <Link
              to="home"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="about"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="project"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              Project
            </Link>
          </li>
          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
            >
              Contact
            </Link>
          </li>
         <li>
           <a 
  href={Chandan_Swain_MCA_2025P} 
  download="Chandan_Swain_MCA_2025P.pdf"
  style={{ textDecoration: 'none', color: 'white',  }}
>
  Resume
</a>

          </li>
        </ul>
      </nav>
    </div>
  );
}
// function resume() {alert();
//   ;
// }
export default Nav;
