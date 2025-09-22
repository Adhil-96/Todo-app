import React, { useEffect, useRef, useState } from 'react';
import { IoMdArrowRoundBack } from "react-icons/io";

import './StopWatch.css';
import { useNavigate } from 'react-router-dom';

function StopWatch() {

    const[time,setTime]=useState(0);
    const[laps,setLap]=useState([]);
    const stopWatchRef=useRef(0);
    const intervalRef=useRef(null);
    const autoStartRef=useRef(false);
    const navigateBack=useNavigate();

    useEffect(()=>{
        window.addEventListener('blur',handleBlur);
        window.addEventListener('focus',handleFocus);

        return()=>{
            window.removeEventListener('blur',handleBlur);
            window.removeEventListener('focus',handleFocus)
        }
    },[time])

    const handleStart=()=>{
        if(intervalRef.current)return;
        stopWatchRef.current=new Date().getTime()-time;
        intervalRef.current=setInterval(()=>{
            setTime(new Date().getTime()-stopWatchRef.current)
        },10);
    }

    const handlePause=()=>{
        clearInterval(intervalRef.current)
        intervalRef.current=null;
    }

    const handleReset=()=>{
        clearInterval(intervalRef.current)
        setTime(0);
    }

    const handleBlur=()=>{
        autoStartRef.current=!!intervalRef.current;
        clearInterval(intervalRef.current)
    }

    const handleFocus=()=>{
        if(autoStartRef.current){
            autoStartRef.current=false;
            handleStart();
        }
    }

    const handleLap=()=>time&&intervalRef.current ? setLap([...laps,{...laps,lap:timeFormat(),lapShow:true}]) : null;

    const handleLapsShow=(indexVal)=>{
        setLap((prevLap)=>
            prevLap.map((lap,index)=>
                index===indexVal ? {...lap,lapShow:false} : lap
            )
        )
    }
    
    const timeFormat=()=>{
        let ms=zeroAdding(Math.floor((time%1000)/10));
        let s=zeroAdding(Math.floor((time/1000)%60))
        let m=zeroAdding(Math.floor((time/1000/60)%60))
        let h=zeroAdding(Math.floor(time%1000/60/60))

        return(`${h} : ${m} : ${s} : ${ms}`);
    }

    const zeroAdding=(val)=>(val<=9 ? "0"+val :val)


  return (
    <div className='container'>
        <IoMdArrowRoundBack className='back-btn' onClick={()=>navigateBack(-1)} />
        <h1 className='time-display'>{timeFormat(time)}</h1>      
        <div className="time-buttons">
            <button onClick={handleStart}>Start</button>
            <button onClick={handlePause}>Pause</button>
            <button onClick={handleReset}>Reset</button>
            <button onClick={handleLap}>Lap</button>
        </div>
        <div className='lap-box'>
            {laps.map((lap,index)=>{
                if(lap.lapShow){
                    return (
                        <div className='laps'>
                            <h1>{lap.lap}</h1>
                            <button onClick={()=>handleLapsShow(index)}>X</button>
                        </div>
                    )
                }
            })}
        </div>
    </div>
  )
}

export default StopWatch;


