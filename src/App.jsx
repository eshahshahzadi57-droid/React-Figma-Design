// 2
// function App(){
//   return (
//     <div>
//       <h1>Hello React!</h1>
//     </div>
//   )
// }

// export default App

import React from "react";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import "./App.css";

function App(){
  return (
    <div className="app-shell">
      <Sidebar/>
      <MainContent/>
    </div>
  );
}

export default App;
