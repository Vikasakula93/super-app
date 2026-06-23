import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

function Register() {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.username ||
      !formData.email ||
      !formData.mobile
    ) {
      alert("All fields are required");
      return;
    }

    setUser(formData);
    navigate("/categories");
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center px-4">
      <h1 className="text-4xl font-bold text-center mb-6 mr-10 bg-gradient-to-r from-green-400 via-emerald-500 to-cyan-400 bg-clip-text text-transparent">
            Super App
          </h1>
      <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl"
        >
        <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-green-400 via-emerald-500 to-cyan-400 bg-clip-text text-transparent">
          Registration
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          className="m-3 w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition-all"
          onChange={handleChange}
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          className="m-3 w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition-all"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="m-3 w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition-all"
          onChange={handleChange}
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile"
          className="m-3 w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition-all"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full mt-2 py-3 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-400 hover:scale-[1.02] transition-all duration-300"
        >
          Continue
        </button>
      </form>
    </div>
  );
}

export default Register;