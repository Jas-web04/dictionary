import React from 'react'
const button_style = {
    borderRadius: '20px',
    width: '30%',
    height: '40px',
    boxShadow: '2px 2px 6px rgba(12,12,12,0.4)',
    borderColor: 'azure',
    backgroundColor: 'cornflowerblue',
    color: 'antiquewhite',
    fontSize: 'medium'
}

function hoverAction(event) {
  const button = event.target;
  console.log(button)
  button.innerText='text changed'
}

// function buttonAction(event){
//   alert("button clicked ")
// 
export default function Button(props) {
  
  function leaveHoverAction(event) {
    const button = event.target;
    button.innerText= props.text
  }
  return (
    <button style={button_style} onClick={props.buttonAction} onMouseOver={hoverAction} onMouseLeave={leaveHoverAction}>{ props.text }</button>
  )

}
