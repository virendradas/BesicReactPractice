import React from "react";
import "./NavBar.css";
import {Link} from "react-router-dom";

export default function App()
{
  return(
    <nav>
        <h1>MyPorfolio</h1>

        <ul>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/about"}>About</Link></li>
            <li><Link to={"/contact"}>Contact</Link></li>
        </ul>
    </nav>
  )

}