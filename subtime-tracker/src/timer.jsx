import { useState, useEffect } from "react";
import styles from "./time.module.css";

export default function Timer({ currentSubject,setCurrentSubject,addSession }) {
  const [time, setTime] = useState(0);       
  const [running, setRunning] = useState(false);
  const [startTime, setStartTime] = useState(null);
  
  
  useEffect(() => {
    let timer;
    if (running) {
      if (!startTime) setStartTime(new Date());  
      timer = setInterval(() => setTime(prev => prev + 1), 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [running]);

  const handleAddSession = () => {
    if (!currentSubject) return;

    const endTime = new Date();
    const durationSec = Math.floor((endTime - startTime) / 1000);

    addSession({
      subject: currentSubject,
      startTime: startTime.toLocaleTimeString(),
      endTime: endTime.toLocaleTimeString(),
      duration: `${durationSec} sec`
      
    });

   
    setTime(0);
    setStartTime(null);
    setRunning(false);
  };

  const handleStop = () => {
    setRunning(false); 
  };

  const handleReset = () => {
    setTime(0);
    setStartTime(null);
    setRunning(false);
    setCurrentSubject("");
  };

  const displayMinutes = Math.floor(time / 60);
  const displaySeconds = time % 60;

  return (
    <div className={styles.modernTimer}>
      <h2>Timer :: {displayMinutes}:{displaySeconds.toString().padStart(2, "0")}</h2>

      <div style={{ marginTop: "20px" }}>
        <button
          className={styles.modernstartButton}
          onClick={() => setRunning(true)}
        >
          Start
        </button>

        <button
          className={styles.modernstopButton}
          onClick={handleStop}
        >
          Stop
        </button>

        <button
          className={styles.modernaddSession}
          onClick={handleAddSession}
        >
          Add Session
        </button>

        <button
          className={styles.modernresetButton}
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
