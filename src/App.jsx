import React from "react";
import { BrowserRouter, Routes, Route} from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NavBar from "./components/NavBar.jsx"

export default function App()
{
  return(
    <>

      <BrowserRouter>
      
        <NavBar />

        <Routes>
          <Route path="" element={<Home />}/>
          <Route path="about" element={<About />}/>
          <Route path="Contact" element={<Contact />}/>
        </Routes>

      </BrowserRouter>

    </>
  )












  // let [name, setName] = useState("virendra");

  // return(
  //   <center>
  //     <h1>This is my first code</h1>
  //     <p>Hello {name}</p>

  //     <button onClick={() =>{
  //       setName("jayaa");
  //       console.log(name);
  //     }}>Change Name</button>
  //   </center>
  // )

}