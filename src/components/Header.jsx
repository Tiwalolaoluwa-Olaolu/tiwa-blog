import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
      <header id="nav-bar">
        <h1 className="page-title">Tiwa's Blog</h1>
        <nav className="nav-list">
          <Link to="/" className="nav-btn">Home</Link>
          <Link to="/blog-posts" className="nav-btn">Blog Posts</Link>
        </nav>
      </header>
    </>
  )
};

export default Header;
