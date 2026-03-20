import React, {useState} from "react";
import "./page.css";

export default function App() {
  let [count, setCount] = useState(0);
  return (
    <center>
      <main>
        <div className="HomePageCon">
          <h1>This is my portfolio</h1>
          <h3>You can show my details </h3>
        </div>

        
        <div className="game"> 
          <h1>Count : {count}</h1>

          <button onClick={() => {
            setCount(count+1);
          }}>increase</button>

          <button onClick={() =>{
            setCount(count-1);
          }}>decrease</button>

          <button onClick={() => {
            setCount(0)
          }}>Clear</button>

          <div>
            <button onClick={() => {
              setCount(count+1)
            }}>1</button>
            <button onClick={() => {
              setCount(count+2)
            }}>2</button>
            <button onClick={() => {
              setCount(count+3)
            }}>3</button>
            <button onClick={() => {
              setCount(count+4)
            }}>4</button>
            <button onClick={() => {
              setCount(count+5)
            }}>5</button>
          </div>
        </div>
      </main>
    </center>
  )

}