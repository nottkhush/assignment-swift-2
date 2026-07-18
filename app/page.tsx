"use client"
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Home() {

  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [startTimeStamp, setStartTimeStamp] = useState<string | null>(null);
  const [stopTimeStamp, setStopTimeStamp] = useState<string | null>(null);
  const timeRef = useRef<NodeJS.Timeout | null> (null);


  const startTimer = () => {
    if(!isActive) {
      // console.log(`start timestamp: ${new Date().toLocaleTimeString()}`);
      setStartTimeStamp(new Date().toLocaleTimeString());
      setStopTimeStamp(null);
      setIsActive(true);
      setIsPaused(false);
    }
  }

  const stopTimer = () => {
    if(isActive || isPaused){
      // console.log(`stop timestamp: ${new Date().toLocaleTimeString()}`);
      setStopTimeStamp(new Date().toLocaleTimeString());
    }
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(30);
  }

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  }

  useEffect(() => {
    if(isActive && !isPaused){
      timeRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if(prev === 0){
            // console.log(`end timestamp: ${new Date().toLocaleTimeString()}`);
            setStopTimeStamp(new Date().toLocaleTimeString());
            setIsActive(false);
            clearInterval(timeRef.current!);
            return 30;
          }

          return prev - 1;
        })
      }, 1000);
    } else {
      if(timeRef.current) clearInterval(timeRef.current);
    }

    return () => {
      if(timeRef.current) clearInterval(timeRef.current);
    }
  }, [isActive, isPaused]);

  return (
    <>

      <div>

        <h1>{timeLeft}</h1>
        {!isActive && !isPaused ? (
          <button onClick={startTimer}>
            Start
          </button>
        ) : (
          <button onClick={stopTimer}>
            Stop
          </button>
        )}

        {(isActive || isPaused) && (
          <button onClick = {togglePause}>
            {isPaused ? "Resume" : "Pause"}
          </button>
        )}
      </div>
      <div>
        <p>Start Timestamp: {startTimeStamp || 'not started'}</p>
        <p>Stop Timestamp: {stopTimeStamp || 'not stopped'}</p>
      </div>
    </>
  );
}
