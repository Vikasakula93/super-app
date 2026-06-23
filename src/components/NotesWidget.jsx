import { useEffect, useState } from "react";

function NotesWidget() {
  const [note, setNote] = useState("");

  useEffect(() => {
    const savedNote = localStorage.getItem("note");
    if (savedNote) {
      setNote(savedNote);
    }
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setNote(value);
    localStorage.setItem("note", value);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
      <h2 className="text-xl font-semibold text-green-400 mb-4">📝 Quick Notes</h2>

      <textarea className="
        w-full h-48 bg-zinc-800 border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400 resize-none"
      />
    </div>
  );
}

export default NotesWidget;