import React from "react";
import {Nav} from "./components/Nav.jsx";
// import Navbar from "./components/Nav.jsx"; for default export
const App =() =>{
  const user=["ajay","vijay","siva","kumar","ram","raj","ravi","raja","arun","anil"];
  return (
    <div className="p-3 h-screen bg-black text-white flex justify-center items-center">
      {user.map(function (elem){
        return <Nav user={elem}/>
      })}
    </div>
  )
}
export default App

// rafce - shortcut for creating a functional component.