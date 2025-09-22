import React, { useEffect, useRef, useState } from 'react';


function Timer3() {

    const [time,setTime]=useState(0);
    const hourRef=useRef(0);
    const minuteRef=useRef(0);
    const secondRef=useRef(0);
    const intervalRef=useRef(null)

    
    const handleStart=()=>{

      if(intervalRef.current) return;
      
      const hour=hourRef.current.value||0;
      const minute=minuteRef.current.value||0; 
      const second=secondRef.current.value||0;

      let totalSeconds=(hour*60*60) + (minute*60) + second;
      if(time===0){
        setTime(totalSeconds);
      }
      intervalRef.current=setInterval(() => {
        setTime((prev)=>{
          if(prev===0){
            clearInterval(intervalRef.current);
            intervalRef.current=null;
            return 0;

          }
          return prev-1;
        })
      }, 1000);
    }

    const handlePause=()=>{
      clearInterval(intervalRef.current);
      intervalRef.current=null;
    }

    const handleReset=()=>{
      clearInterval(intervalRef.current);
      intervalRef.current=null;
      setTime(0);
      hourRef.current.value="";
      minuteRef.current.value="";
      secondRef.current.value="";
    }

    const zeroAdding=(num)=> num<=9 ? "0" + num : num;



  return (
    <div className='container'> 
    
        <div className="input-box">
          <input type="text" list='hour' className="add-input" ref={hourRef} />
          <datalist id='hour'>
            {Array.from({length:24},(_,index)=>(
              <option key={index} value={index}/>
            ))}
          </datalist>

          <input list='minute' type="text" className="add-input" ref={minuteRef} />
          <datalist id='minute'>
            {Array.from({length:60},(_,index)=>(
              <option key={index} value={index}/>
            ))}
          </datalist>

          <input list='second' type="text" className="add-input" ref={secondRef} />
          <datalist id='second'>
            {Array.from({length:60},(_,index)=>(
              <option key={index} value={index}/>
            ))}
          </datalist>
        </div> 
        
        <div className="runner-box">
          <h1 className="time-runner">{zeroAdding(Math.floor(time/60/60))}</h1>
          <h1 className="time-runner">{zeroAdding(Math.floor(time/60%60))}</h1>
          <h1 className="time-runner">{zeroAdding(Math.floor(time%60))}</h1>
        </div>
      

      <div className="time-buttons timer-buttons">
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  )
}

export default Timer3
