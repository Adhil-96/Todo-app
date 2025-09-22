import React, { useMemo, useRef, useState } from 'react';
import { IoMdArrowRoundBack } from "react-icons/io";

import  './Timer.css';
import { useNavigate } from 'react-router-dom';


function Timer2() {

    const [time,setTime]=useState(0);
    const [timerRun,setTimerRun]=useState(false);
    const [timeUp,setTimeUp]=useState(false);
    const intervalRef=useRef(null);
    const timespentRef=useRef(0)
    const hourRef=useRef(0);
    const minuteRef=useRef(0);
    const secondRef=useRef(0);
    const navigateBack=useNavigate();
    
    
  
    const handleStart=()=>{
        if(intervalRef.current) return;

        let newTotal=0;
        if(hourRef.current) newTotal+=Number(hourRef.current.value)*(60*60*1000);
        if(minuteRef.current) newTotal+=Number(minuteRef.current.value)*(60*1000);
        if(secondRef.current) newTotal+=Number(secondRef.current.value)*(1000);

        if(newTotal<=0 && time===0)return;
        setTimerRun(true)
        let initialTime=time
        if(time===0){
          initialTime=newTotal;
          setTime(newTotal)
        }
            
        timespentRef.current=Date.now() + initialTime;
        
        intervalRef.current=setInterval(() => {
            let remaining=timespentRef.current-Date.now();
            if(remaining<=0){
              clearInterval(intervalRef.current);
              intervalRef.current=null
              setTimeUp(true);
              setTimerRun(false);
            }
            setTime(remaining);
        }, 10);
    };

    const handlePause=()=>{
      clearInterval(intervalRef.current);
      intervalRef.current=null;
    }

    const handleReset=()=>{
      clearInterval(intervalRef.current);
      intervalRef.current=null;
      setTime(0);
      setTimerRun(false);
    }

    const startAgain=()=>{
      setTimeUp(false)
      handleReset();
    }

    const zeroAdding=(val)=>val<=9 ? "0"+val : val ;  
    

  return (
    <div className='container'>
      <IoMdArrowRoundBack className='back-btn' onClick={()=>navigateBack(-1)} />      
      {
        timeUp ?
        <div>
          <h1>Time UP</h1>
          <button onClick={startAgain}>Start Again</button>
        </div> :

        
          !timerRun ?
          <div className="input-box">
            <input placeholder='HH' className='add-input' type="text" ref={hourRef} id="" />
            <input placeholder='MM' className='add-input' type="text" ref={minuteRef} id="" />
            <input placeholder='SS' className='add-input' type="text" ref={secondRef} id="" />
          </div> 
          :
          <div className="runner-box">
            <h1 className='time-runner'>{zeroAdding(Math.floor(time/1000/60/60))}</h1>
            <h1 className='time-runner'>{zeroAdding(Math.floor((time/1000/60)%60))}</h1>
            <h1 className='time-runner'>{zeroAdding(Math.floor((time/1000)%60))}</h1>
          </div>
      }

      <div className="time-buttons timer-buttons">
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  )
}

export default Timer2