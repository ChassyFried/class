
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BlogList from './BlogList';
import Blog from './Blog';


export default function App() {
  return (
    <BrowserRouter>
      <header>
        <h1>My Blog</h1>
      </header>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/blog/:id" element={<Blog />} />
      </Routes>
    </BrowserRouter>
  );
}