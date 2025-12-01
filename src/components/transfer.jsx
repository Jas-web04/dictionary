import React from 'react'
import Button from './button'

function transferAction(event){
  alert("Transferring fund")
}
function loginAction(event){
  alert("Logging in user")
}



export default function Transfer() {
  return (
    <div className='container'>
        <form action="">
            <input placeholder='Account Number' type="text" />
            <input placeholder='Amount' type="text" />

            <Button text='Transfer' buttonAction={transferAction}/>

            <Button text='Login' buttonAction={loginAction}/>
            
            <Button text='Hover me'/>
           

        </form>
    </div>
  )
}
