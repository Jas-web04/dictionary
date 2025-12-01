import React, { useState, useRef, useEffect } from 'react'

export default function Deposit() {

    const [makeDeposit, setMakeDeposit] = useState('');
     const [errorMessage, setErrorMessage] = useState(null);
     const [timerId, setTimerId] = useState(null);

     const timerRef = useRef(null);

         const errorSuccessRef = useRef(null);

        function handleDepositChange(event) {
            setMakeDeposit(event.target.value);
        }
        function processDeposit(event) {
            event.preventDefault();
                    if (makeDeposit <= 100 ) {
            setErrorMessage('Amount must be greater than 100');
            errorSuccessRef.current.innerText = errorMessage;
             errorSuccessRef.current.className = 'errorText';

        }else{
            setErrorMessage(null);
            errorSuccessRef.current.innerText = 'process your deposit...';
            errorSuccessRef.current.style.color = 'green';
            errorSuccessRef.current.className = ''
            errorSuccessRef.current.style.textAlign = 'center';
            setTimeout(() => {
                errorSuccessRef.current.innerText = '';
            }, 3000);
         }


        }

            useEffect(() => {
                let start = 0
                let timerId = setInterval(() => {
                    
            
            start += 1;
            timerId = `Timer: ${start} seconds`;

        }, 1000);
            }, []);
        
  return (
    <form>

        <p>{timerId}</p>
        <h1>How much do you want to deposit</h1>
        <input type="number" value={makeDeposit} onChange={handleDepositChange}/>
        <input type="submit" onClick={processDeposit}/>
        <p ref={errorSuccessRef}></p>
    </form>
  )
}






































    //    const [depositAmount, setDepositAmount] = useState('');
    //     const [errorMessage, setErrorMessage] = useState(null);

    //     const errorSuccessRef = useRef(null);
        
    //     function handleKeywordChange(event) {
    //         setDepositAmount(event.target.value);
    //     }

    //     function processDeposit(event) {
    //     event.preventDefault();
    //     // Add search processing logic here
        // if (depositAmount <= 100 ) {
        //     setErrorMessage('Amount must be greater than 100');
        //     errorSuccessRef.current.innerText = errorMessage;
        //      errorSuccessRef.current.className = 'errorText';

        // }else{
        //     setErrorMessage(null);
        //     errorSuccessRef.current.innerText = 'process your deposit...';
        //     errorSuccessRef.current.style.color = 'green';
        //     errorSuccessRef.current.className = ''
        //     errorSuccessRef.current.style.textAlign = 'center';
        //     setTimeout(() => {
        //         errorSuccessRef.current.innerText = '';
        //     }, 3000);
        //  }
    // }