import { useEffect, useState } from "react";
import { getNews } from "../services/newsApi";

function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    getNews().then(setArticles);
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  if (!articles.length) {
    return <p>Loading News...</p>;
  }

  const article = articles[current];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-lg">
      <div className="m-3 px-4 pt-4 text-green-400 font-semibold"> 📰 Latest News</div>

      <img
        src={article.urlToImage}
        alt={article.title}
        className="w-full h-48 object-cover"
      />

      <h3 className="font-bold text-lg p-4">
        {article.title}
      </h3>

      <p className="text-zinc-400 px-4 pb-4 text-sm">
        {article.description}
      </p>
    </div>
  );
}

export default NewsWidget;