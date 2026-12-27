
import BlogList from './BlogList';
import Blog from './Blog';
import './App.css';

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');

  return (
    <>
      <header className="header">
        <h1>My Blog</h1>
      </header>

      {postId ? <Blog /> : <BlogList />}
    </>
  );
}

