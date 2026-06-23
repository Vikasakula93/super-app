import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

const categoryList = [
  "Action",
  "Comedy",
  "Drama",
  "Music",
  "Sports",
  "Thriller",
  "Fantasy",
  "Romance",
  "Adventure",
];

function Categories() {
  const navigate = useNavigate();
  const setCategories = useStore((state) => state.setCategories);

  const [selected, setSelected] = useState([]);

  const handleCategoryClick = (category) => {
    if (selected.includes(category)) {
      setSelected(selected.filter((item) => item !== category));
    } else {
      setSelected([...selected, category]);
    }
  };

  const handleContinue = () => {
    if (selected.length < 3) {
      alert("Please select at least 3 categories");
      return;
    }

    setCategories(selected);
    navigate("/dashboard");
  };

  return (
  <div className="min-h-screen bg-black text-white p-8">
    <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
      Choose Your Interests
    </h1>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {categoryList.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryClick(category)}
          className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
            selected.includes(category)
              ? "bg-gradient-to-r from-green-500 to-emerald-400 text-white border-transparent"
              : "bg-zinc-900 border-zinc-700 text-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>

    <p className="mt-6 text-lg">
      Selected: {selected.length}
    </p>

    <button
      onClick={handleContinue}
      className="mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-cyan-500 font-semibold hover:scale-105 transition-all"
    >
      Continue
    </button>
  </div>
);
}

export default Categories;