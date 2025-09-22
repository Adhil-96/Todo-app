import React, { useRef, useState } from 'react';
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import  './Timer.css';

function Timer() {
  const navigateBack=useNavigate();

  const TimeFactor={
    Hour:"hh",
    Minute:"mm",
    Second:'ss',
  }

  const Config={
    [TimeFactor.Hour]:{
      value:'',
      factor:60*60*1000,
      placeholder:'HH'
    },
    [TimeFactor.Minute]:{
      value:'',
      factor:60*1000,
      placeholder:'MM'
    },
    [TimeFactor.Second]:{
      value:'',
      factor:1000,
      placeholder:'SS'
    }
  }

  const OrderOfTime=[TimeFactor.Hour,TimeFactor.Minute,TimeFactor.Second];

  const [config,setConfig]=useState(structuredClone(Config));
  const [time,setTime]=useState(0);
  const [totalMilliseconds,setTotalMilliseconds]=useState(0)
  const intervalRef=useRef(null);
  const timespentRef=useRef(0);
  const [timeUp,setTimeUp]=useState(false);

  

  const handleInputChange=(orderKey,event)=>{
      let newConfig=structuredClone(config);
      newConfig[orderKey].value=event.target.value;
          

      let newTotal=0;
      OrderOfTime.forEach((key)=>{
        let data=newConfig[key];
        let{value,factor}=data;

        if(value && !isNaN(value) && value.trim() !== ""){
          newTotal += Number(value) * factor;
        }
      })
      setConfig(newConfig);
      setTotalMilliseconds(newTotal) 
  }

    const handleStart=()=>{
      if(intervalRef.current)return ;
           

      timespentRef.current=Date.now()+totalMilliseconds
      intervalRef.current=setInterval(() => {
        let remaining=timespentRef.current - Date.now()
        if(remaining<=0){
          setTimeUp(true)
          clearInterval(intervalRef.current);
          intervalRef.current=null;
        }else{
          setTime(remaining);
          
          const zeroAdding=(val)=>(val<=9 ? "0"+val :val)
          const hour=zeroAdding(Math.floor(remaining/1000/60/60));
          const minute=zeroAdding(Math.floor((remaining/1000/60)%60));
          const second=zeroAdding(Math.floor((remaining/1000)%60));

          setConfig((prev)=>({
            hh:{...prev.hh,value:hour},
            mm:{...prev.mm,value:minute},
            ss:{...prev.ss,value:second}
          }))
        }
      }, 10);

    }

    const handlePause=()=>{
      clearInterval(intervalRef.current);
      intervalRef.current=null;
      setTotalMilliseconds(time)
    }
    
    const handleReset=()=>{
        clearInterval(intervalRef.current);
        intervalRef.current=null;
        setTime(0);
        setConfig(structuredClone(Config));
        setTotalMilliseconds(0);
        
    }
    

    const handleTimeUp=()=>{
      setTimeUp(false);
      handleReset();
      setTotalMilliseconds(0)
    }

  return (
    <div className='container'>
      <IoMdArrowRoundBack className='back-btn' onClick={()=>navigateBack(-1)} />
      <div className='input-box'>
        {OrderOfTime.map((orderKey)=>{
          const data=config[orderKey];
          return(
            <input className='add-input'
             value={data.value}
             placeholder={data.placeholder}
             onChange={(event)=>handleInputChange(orderKey,event)} 
             type="text" name="" id="" />
          )
        })}
      </div>

      {timeUp ? 
      <div>
        <h1>TimeUp</h1>
        <button onClick={handleTimeUp}>Start Again</button>
      </div> : null }

      <div className="time-buttons timer-buttons">
        <button disabled={ !totalMilliseconds } onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={()=>console.log(totalMilliseconds)}>log</button>
      </div>
    </div>
  )
}

export default Timer
