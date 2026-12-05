
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../CookingTimer.css";

export default function CookingTimer() {
  const [duration, setDuration] = useState(300);
  const [remaining, setRemaining] = useState(300);
  const [endTime, setEndTime] = useState(null);
  const [finished, setFinished] = useState(false);

  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("0");

  const audioRef = useRef(null);

  const running = endTime !== null;

  function playAlarm() {
    const audio = audioRef.current;

    if (!audio || audio.state !== "running") {
      return;
    }

    [0, 0.4, 0.8].forEach(delay => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.type = "sine";
      oscillator.frequency.value = 750;
      gain.gain.value = 0.15;

      oscillator.start(audio.currentTime + delay);
      oscillator.stop(audio.currentTime + delay + 0.25);
    });
  }

  useEffect(() => {
    if (endTime === null) return;

    function updateTimer() {
      const left = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
      );

      setRemaining(left);

      if (left === 0) {
        clearInterval(interval);
        setEndTime(null);
        setFinished(true);
        playAlarm();
      }
    }

    const interval = setInterval(updateTimer, 200);

    return () => clearInterval(interval);
  }, [endTime]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.close().catch(() => {});
      }
    };
  }, []);

  function setTimer(totalSeconds) {
    setEndTime(null);
    setDuration(totalSeconds);
    setRemaining(totalSeconds);
    setFinished(false);

    setMinutes(String(Math.floor(totalSeconds / 60)));
    setSeconds(String(totalSeconds % 60));
  }

  function startTimer() {
    if (running) return;

    try {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (AudioContext) {
        if (!audioRef.current) {
          audioRef.current = new AudioContext();
        }

        audioRef.current.resume().catch(() => {});
      }
    } catch {
      // The visual timer still works without sound.
    }

    const time = remaining > 0
      ? remaining
      : duration;

    setRemaining(time);
    setFinished(false);
    setEndTime(Date.now() + time * 1000);
  }

  function pauseTimer() {
    if (endTime === null) return;

    const left = Math.max(
      0,
      Math.ceil((endTime - Date.now()) / 1000)
    );

    setRemaining(left);
    setEndTime(null);

    if (left === 0) {
      setFinished(true);
      playAlarm();
    }
  }

  function resetTimer() {
    setEndTime(null);
    setRemaining(duration);
    setFinished(false);
  }

  function applyCustomTime(event) {
    event.preventDefault();

    const total =
      Number(minutes) * 60 + Number(seconds);

    if (Number.isInteger(total) && total > 0) {
      setTimer(total);
    }
  }

  const displayMinutes = String(
    Math.floor(remaining / 60)
  ).padStart(2, "0");

  const displaySeconds = String(
    remaining % 60
  ).padStart(2, "0");

  const progress = remaining / duration;
  const circumference = 2 * Math.PI * 90;

  return (
    <div className="timer-page">

      <header className="timer-header">
        <h2>👨‍🍳 Billy the Chef</h2>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>
      </header>

      <main className="timer-main">

        <h1>⏱️ Billy's Cooking Timer</h1>

        <p>Every great chef needs a timer!</p>

        <section className="timer-card">

          <div className="timer-circle">

            <svg viewBox="0 0 220 220">

              <circle
                cx="110"
                cy="110"
                r="90"
                fill="#fff8ed"
                stroke="#ffe3bd"
                strokeWidth="12"
              />

              <circle
                cx="110"
                cy="110"
                r="90"
                fill="none"
                stroke="#ff922b"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={
                  circumference * (1 - progress)
                }
                transform="rotate(-90 110 110)"
              />

            </svg>

            <div className="timer-display">

              <span>
                {displayMinutes}:{displaySeconds}
              </span>

              <small>
                {finished
                  ? "TIME'S UP!"
                  : running
                  ? "COOKING..."
                  : remaining === duration
                  ? "READY TO START"
                  : "PAUSED"}
              </small>

            </div>

          </div>

          {finished && (
            <div
              className="timer-finished"
              role="alert"
            >
              🎉 Time's up! Check your food
              with a grown-up.
            </div>
          )}

          <h2>⚡ Quick Timers</h2>

          <div className="timer-presets">

            {[1, 5, 10, 15, 20, 30].map(time => (
              <button
                key={time}
                onClick={() => setTimer(time * 60)}
              >
                {time} min
              </button>
            ))}

          </div>

          <h2>🕒 Custom Timer</h2>

          <form
            className="timer-custom"
            onSubmit={applyCustomTime}
          >

            <label>
              Minutes
              <input
                type="number"
                min="0"
                max="180"
                step="1"
                required
                value={minutes}
                onChange={event =>
                  setMinutes(event.target.value)
                }
              />
            </label>

            <label>
              Seconds
              <input
                type="number"
                min="0"
                max="59"
                step="1"
                required
                value={seconds}
                onChange={event =>
                  setSeconds(event.target.value)
                }
              />
            </label>

            <button type="submit">
              Set Time
            </button>

          </form>

          <div className="timer-controls">

            <button
              className="timer-start"
              onClick={startTimer}
              disabled={running}
            >
              ▶ {remaining > 0 && remaining < duration
                ? "Resume"
                : "Start"}
            </button>

            <button
              className="timer-pause"
              onClick={pauseTimer}
              disabled={!running}
            >
              ⏸ Pause
            </button>

            <button
              className="timer-reset"
              onClick={resetTimer}
            >
              🔄 Reset
            </button>

          </div>

        </section>

        <div className="timer-safety">

          <h3>🛡️ Billy's Safety Tip</h3>

          <p>
            Never leave cooking food unattended.
            Ask a grown-up for help with hot appliances.
            Keep this page open while using the timer.
            Always check that your food is safely cooked!
          </p>

        </div>

      </main>
    </div>
  );
}
