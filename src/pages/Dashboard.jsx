import useStore from "../store/useStore";
import NotesWidget from "../components/NotesWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import { Navigate } from "react-router-dom";

function Dashboard() {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  if (!user?.name) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
        Super Dashboard
      </h1>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg mb-6">
  <div className="flex items-center gap-4">
    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 flex items-center justify-center text-2xl font-bold">
      {user.name?.charAt(0).toUpperCase()}
    </div>

    <div>
      <h2 className="text-xl font-bold text-white">
        {user.name}
      </h2>

      <p className="text-zinc-400">
        @{user.username}
      </p>
    </div>
  </div>

  <div className="mt-4 space-y-2 text-sm text-zinc-300">
    <p>📧 {user.email}</p>
    <p>📱 {user.mobile}</p>
  </div>
</div>

      <div className="mt-4 mb-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg mb-6">
  <h2 className="text-xl font-semibold text-green-400 mb-4">
    Your Interests
  </h2>

  <div className="m-2 flex flex-wrap gap-3">
    {categories.map((category) => (
      <div
        key={category}
        className="m-3 px-5 py-2 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 text-white font-medium shadow-md hover:scale-105 transition-all"
      >
        {category}
      </div>
    ))}
  </div>
</div>

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <WeatherWidget />
        <NewsWidget />
        <TimerWidget />
        <NotesWidget />
      </div>
    </div>
  );
}

export default Dashboard;