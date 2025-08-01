import { useState } from "react"
import React from 'react'


const Textform = (props) => {
const[text ,setText]= useState("Enter Text here2")


const onchanger =(event)=>{
setText(event.target.value)
}
const convert=()=>{
     let newtext=text.toUpperCase();
    setText(newtext);
    props.showalert(" data has been converted to uppercase","success")
    
    // document.body.style.backgroundColor="aqua"
    // document.querySelector("#Mybox").style.backgroundColor="blue"
    // document.querySelector("#Mybox").style.color="white"

}
const convert1=()=>{
     let newtext=text.toLowerCase();
    setText(newtext);
      props.showalert(" data has been converted to lowercase","success")
    //  document.body.style.backgroundColor="yellow"
    //  document.querySelector("#Mybox").style.backgroundColor="brown"
    //  document.querySelector("#Mybox").style.color="black"

}
const convert2=()=>{
    let newbtn="";
    setText(newbtn)
      props.showalert("Space has been removed","success")
}
const convert3=()=>{
    let bg= document.querySelector("#Mybox")  
    bg.select();
    navigator.clipboard.writeText(bg.value)
      props.showalert(" data has been copied","success")
    // setText(newbtn)
}



  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
    <h1>{props.heading}</h1>
    <div className="mb-3">
  <textarea className="form-control" id="Mybox" rows="8" value={text}  onChange={onchanger}  style={{backgroundColor:props.mode==='dark'?'gray':'white',
    color:props.mode==='dark'?'white':'#042743'
  }}></textarea>
</div>
  <button className="btn btn-primary"  onClick={convert}>convert to uppercase</button>
  <button className="btn btn-primary mx-1"  onClick={convert1}>convert to lowercase</button>
  <button className="btn btn-primary mx-1"  onClick={convert2}>Clear All</button>
  <button className="btn btn-primary mx-1"  onClick={convert3}>Copy Text</button>
</div>

<div className="container my-2" style={{color:props.mode==='dark'?'white':'#042743'}}>
    <h1>Your text summary</h1>
    <p> {text.split(" ").length} <b>words</b> &  {text.length} <b>Character</b></p>
    <p>It will take {0.008* text.split(" ").length} <b>minutes</b> to read</p>
    <h3>Preview</h3>
    <p>{text.length>0?text:'Enter something in textaera for Preview'}</p>
</div>

</>
 
  )
}

export default Textform
