import React, { useRef, useState } from 'react'

function Stopwatch2() {

    const [time,setTime]=useState(0);
    const intervalRef=useRef(null);
    const stopWatchRef=useRef(0);
    const [laps,setLaps]=useState([]);

    const handleStart=()=>{
        if(intervalRef.current)return;

        stopWatchRef.current=Date.now()-time;
        intervalRef.current=setInterval(() => {
          setTime(Date.now()-stopWatchRef.current)
        }, 10);
    }

    const handlePause=()=>{
      clearInterval(intervalRef.current)
      intervalRef.current=null;
    }

    const handleReset=()=>{
      clearInterval(intervalRef.current)
      intervalRef.current=null;
      setTime(0);
    }

    const handleLap=()=>time && intervalRef.current ? setLaps([...laps,{...laps,lap:timeFormat(),lapShow:true}]) : null;

    const handleLapShow=(indexVal)=>{
      setLaps((prevLap)=>
      prevLap.map((lap,index)=>
      index===indexVal ? {...lap,lapShow:false} : lap
    ))
    }

    const timeFormat=()=>{
      let h=zeroAdding(Math.floor(time/1000/60/60));
      let m=zeroAdding(Math.floor(time/1000/60));
      let s=zeroAdding(Math.floor(time/1000));
      let ms=zeroAdding(Math.floor((time%1000)/10))
       return (`${h} : ${m} : ${s} : ${ms}`);
    }
    const zeroAdding=(num)=>num <=9 ? "0"+num : num

  return (
    <div className='container'>
      <h1 className="time-display">{timeFormat(time)}</h1>
      <div className="time-buttons">
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleLap}>Lap</button>
      </div>

      <div className="lap-box">
        {laps.map((lap,index)=>{
          if(lap.lapShow){
            return(
              <div className="laps">
                <h1>{lap.lap}</h1>
                <button onClick={()=>handleLapShow(index)}>X</button>
              </div>
            )
          }
        })}
      </div>
    </div>
  )
}

export default Stopwatch2
