import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
export default function Deposit() {

    const [makeDeposit, setMakeDeposit] = useState('');
     const [errorMessage, setErrorMessage] = useState(null);

     const [timeLeft, setTimeLeft] = useState(null);
     const [depositMade, setDepositMade] = useState(false);
     const TIME_LIMIT = 10; // 60 seconds countdown
        const navigate = useNavigate();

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
                clearInterval(timerRef.current);
                timerRef.current = null;
                setDepositMade(true);
                setTimeLeft(null);

                setTimeout(() => {
                    navigate('/about');
                }   , 3000);
            }
        }

        useEffect(() => {
           
               
            //if timeleft is null and deposit has not been made, start the countdown
            if (!depositMade && timeLeft === null) {
            
                setTimeLeft(TIME_LIMIT);
               timerRef.current  = setInterval(() => { setTimeLeft(prev=>prev-1)},1000)
            }
            // else if(timeLeft == 0 ){
            //     clearInterval(timerId)
            //     setTimeLeft(0)
            //     setDepositMade(false);
            //     alert("time up")
            // }
             // Clean up the interval (very important!)
            return () => clearInterval(timerRef.current);
        }, [depositMade]);
        
        useEffect(() => {

            
            if (timeLeft === 0) {
                alert("Time is up!");
                setDepositMade(false);
                console.log("deposit failed");
                clearInterval(timerRef.current);
                timerRef.current = null
                setTimeLeft(0);
                
            }
             //return () => clearInterval(timerId);
        }, [timeLeft]);
        
  return (
    <form>
        {
            // ternary operator to show time left if deposit is made
            timeLeft  ? <p>{timeLeft} seconds left</p> : ""
        }
       
        <h1>How much do you want to deposit</h1>
        {
            timeLeft === 0 ? <p className="errorText"> Deposit time expired. Please try again. </p> : <>
            <input type="number" value={makeDeposit} onChange={handleDepositChange}/>
        <input type="submit" onClick={processDeposit} value='deposit'/>
            </>
        }
        {depositMade ? <p className="successText"> Deposit of {makeDeposit} successful! </p> : "" }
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