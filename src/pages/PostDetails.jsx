import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadPost() {
      setLoading(true);
      setNotFound(false);

      const res = await fetch("https://jsonplaceholder.typicode.com/posts");

      const data = await res.json();
      const firstFive = data.slice(0, 5);

      const found = firstFive.find((p) => String(p.id) === String(id));

      if (!found) {
        setNotFound(true);
        setPost(null);
      } else {
        setPost(found);
      }
      setLoading(false);
    }

    loadPost();
  }, [id]);

  if (loading) return <Loader text="Загружаем пост..." />;
  if (notFound) return <h2>Пост не найден</h2>;

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => navigate("/posts")}>
        ← Назад к постам
      </button>

      <h1>Пост #{post.id}</h1>
      <h2>{post.title}</h2>
      <p className="detailsBody">{post.body}</p>
    </div>
  );
}
