import { Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="app">
      <header className="header">
        <div className="container header__inner">
          <h2 className="logo" onClick={() => navigate('/')}>
            Блог
          </h2>

          <nav className="nav">
            <button
              className={isActive('/') ? 'nav__btn active' : 'nav__btn'}
              onClick={() => navigate('/')}
            >
              Главная
            </button>

            <button
              className={isActive('/about') ? 'nav__btn active' : 'nav__btn'}
              onClick={() => navigate('/about')}
            >
              О нас
            </button>

            <button
              className={location.pathname.startsWith('/posts') ? 'nav__btn active' : 'nav__btn'}
              onClick={() => navigate('/posts')}
            >
              Посты
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">© 2026</div>
      </footer>
    </div>
  );
}
