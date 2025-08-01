import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
// import About from './components/About';
import Alart from './components/Alart';
import { useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   // Link
// } from "react-router-dom";
function App() {
  const[mode,setMode]=useState('light');
  const[alert,setAlert]=useState(null);

   const showalert=(message,type)=>{
        setAlert({
          msg:message,
          type:type
        })
        setTimeout(() => {
          setAlert(null);
        }, 1000);
  }
  
  const togglemode=()=>{
    if(mode==='light'){
          setMode('dark')
          document.body.style.backgroundColor="#042743"
          showalert("dark mode has been enabled", "success")
          document.title="TextUtil - dark mode";
    }
    else{
      setMode('light')
       document.body.style.backgroundColor="white"
     showalert("light mode has been enabled", "success")
      document.title="TextUtil - light mode";
    }
  }
  return (
   <>
  {/* <Router> */}
        <Navbar title="TextUtilis" aboutText="about" mode={mode} togglemode={togglemode} />
        <Alart alert={alert} />
        <div className="container my-3">
          {/* <Routes> */}
            {/* <Route path="/about" element={<About />} /> */}
            {/* <Route path="/" element={<Textform showalert={showalert} heading="Enter the text for analyze" mode={mode} />} /> */}
          {/* </Routes> */}
          <Textform showalert={showalert} heading="Enter the text for analyze" mode={mode} />
        </div>
      {/* </Router> */}

   </>
    );
}

export default App;

