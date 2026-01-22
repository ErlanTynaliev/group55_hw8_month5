import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader.jsx";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadPosts() {
      setLoading(true);

      const res = await fetch("https://jsonplaceholder.typicode.com/posts");

      const data = await res.json();
      setPosts(data.slice(0, 5));
      setLoading(false);
    }

    loadPosts();
  }, []);

  if (loading) return <Loader text="Загружаем посты..." />;

  return (
    <div>
      <h1>Посты</h1>

      <div className="posts">
        {posts.map((post) => (
          <div key={post.id} className="postCard">
            <h3 className="postCard__title">{post.title}</h3>
            <p className="postCard__body">
              {post.body.length > 120 ? post.body.slice(0, 120) + "..." : post.body}
            </p>

            <button className="btn" onClick={() => navigate(`/posts/${post.id}`)}>
              Читать
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
