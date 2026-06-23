import { useEffect, useState } from "react";

function TimerWidget() {
  const [time, setTime] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    if (time === 0) {
      alert("Time Up!");
      setRunning(false);
    }

    return () => clearInterval(interval);
  }, [running, time]);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 text-center">
      <h2 className="mb-5 font-bold mb-2">Timer</h2>

      <p className="mt-5 mb-5 text-6xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
        {time}
      </p>

      <div className="mt-10 flex gap-2 mt-3">
        <button
          onClick={() => setRunning(true)}
          className="px-4 mr-6 py-2 rounded-xl bg-green-500 hover:bg-green-600"
        >
          Start
        </button>

        <button
          onClick={() => setRunning(false)}
          className="px-4 ml-19 mr-10 py-2 rounded-xl bg-red-500 hover:bg-red-600"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setTime(60);
            setRunning(false);
          }}
          className="px-4 py-2 ml-6 rounded-xl bg-cyan-500 hover:bg-cyan-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default TimerWidget;