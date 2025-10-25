// import './App.css';
import React from 'react';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Data from "./components/project-frontend/main.js";
import About from './components/project-frontend/about.js';
import Experience from './components/project-frontend/experience.js';
import Recommended from './components/project-frontend/recommended.js';



function App() {
  return (

       <>
       {/* <Data/> */}
       <Router>
        <Routes>
         <Route path="/" element={<Data />}>
          <Route path="about" element={<About />} />
          <Route path="experience" element={<Experience />} />
          <Route path="recommended" element={<Recommended />} />
         
          </Route>
        </Routes>
       </Router>
     
     
       </>
  );
}

export default App;
