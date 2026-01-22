import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>404</h1>
      <p>Страница не найдена</p>
      <button className="btn" onClick={() => navigate("/")}>
        На главную
      </button>
    </div>
  );
}
