import { useState, useEffect, useRef } from "react";
import TaskList from "./components/TaskList";
import Pomodoro from "./components/Timer";
import Progress from "./components/ProgressBar";
import ThemeToggle from "./components/Theme";

import lofiAudio from "./assets/lofi.mp3";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const [focusMinutes, setFocusMinutes] = useState(() => {
    return JSON.parse(localStorage.getItem("focusMinutes") || "0");
  });

  //audio state
  const [audioOn, setAudioOn] = useState(false);
  const [volume, setVolume] = useState(0.4); 
  const audioRef = useRef(null);

  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("focusMinutes", JSON.stringify(focusMinutes));
  }, [focusMinutes]);

  
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    el.volume = volume;

    if (audioOn) {
      const playPromise = el.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          
        });
      }
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [audioOn, volume]);

  function clearAll() {
    localStorage.clear();
    setTasks([]);
    setFocusMinutes(0);
    window.location.reload();
  }

  const handleVolumeChange = (e) => {
    const v = Number(e.target.value) / 100; 
    setVolume(v);
  };

  return (
    <div className="app-root">
      
      <audio ref={audioRef} src={lofiAudio} loop />

      <header className="app-header">
        <h1 className="app-title">Focusmode</h1>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <ThemeToggle />

          {/*Music on/off toggle */}
          <button
            onClick={() => setAudioOn((prev) => !prev)}
            style={{
              padding: "6px 12px",
              borderRadius: "999px",
              border: "1px solid #d4d4d4",
              backgroundColor: audioOn ? "#22c55e" : "#e5e7eb",
              color: audioOn ? "white" : "black",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontWeight: 500,
            }}
          >
            {audioOn ? "🔊 Music On" : "🔈 Music Off"}
          </button>

          
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ fontSize: "0.75rem" }}>Vol</span>
            <input
              type="range"
              min="0"
              max="100"
              value={Math.round(volume * 100)}
              onChange={handleVolumeChange}
              style={{ width: "80px" }}
            />
          </div>

         
          <button
            onClick={clearAll}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Reset
          </button>
        </div>
      </header>

      <Progress tasks={tasks} focusMinutes={focusMinutes} />

      <main className="main-grid app-section">
        <TaskList tasks={tasks} setTasks={setTasks} />
        <Pomodoro setFocusMinutes={setFocusMinutes} />
      </main>

      <section className="app-section"></section>
    </div>
  );
}
