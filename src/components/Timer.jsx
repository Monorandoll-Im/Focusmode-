
import { useEffect, useState } from "react";
import styles from "./TimerStyling.module.css";

export default function Pomodoro({ setFocusMinutes }) {
  const [time, setTime] = useState(0);        
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  
  useEffect(() => {
    let id;
    if (isRunning) {
      id = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => {
      if (id) clearInterval(id);
    };
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);

const handleStop = () => {
  setIsRunning(false);

  if (time > 0) {
    
    const minutes = Math.max(1, Math.round(time / 60));
    setFocusMinutes((prev) => prev + minutes);
  }
};


  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((prev) => [...prev, time]);
  };

  const formatTime = (totalSeconds) => {
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const s = String(totalSeconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Pomodoro / Stopwatch</h2>

      <div className={styles.time}>{formatTime(time)}</div>

      <div className={styles.controls}>
        {!isRunning ? (
          <button
            className={`${styles.button} ${styles.start}`}
            onClick={handleStart}
          >
            Start
          </button>
        ) : (
          <button
            className={`${styles.button} ${styles.pause}`}
            onClick={handleStop}
          >
            Stop
          </button>
        )}

        <button
          className={`${styles.button} ${styles.reset}`}
          onClick={handleReset}
        >
          Reset
        </button>

        <button className={styles.button} onClick={handleLap}>
          Lap
        </button>
      </div>

      <div className={styles.laps}>
        {laps.map((lap, index) => (
          <p key={index} className={styles.lapItem}>
            Lap {index + 1}: {formatTime(lap)}
          </p>
        ))}
      </div>
    </section>
  );
}
