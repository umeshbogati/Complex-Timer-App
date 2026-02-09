import { useState, useEffect } from "react";

const stopWatch = () => {
    const[time, setTime] = useState(0);
    const[isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval: number | undefined;

        if(isRunning) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 1);
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    },[isRunning]);


    const handleStart = () => {
        console.log("Timer is Running");
        setIsRunning(true);
    };

    const handleStop = () => {
        console.log("Timer has Stopped.");
        setIsRunning(false);
    };

    const handleReset = () => {
        console.log("TImer is reseted.");
        handleStop();
        setTime(0);
    };
    return (
        <div>
            <h2>StopWatch</h2>
            <h1>{time} seconds</h1>

            <button onClick={handleStart}>Start</button>
            <button onClick={handleStop}>Stop</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
};

export default stopWatch;