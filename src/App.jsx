import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BlogPosts from '../src/pages/BlogPosts';
import Home from '../src/pages/Home';
import PageInProgress from './pages/PageInProgress';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/" 
          element={<Home />}
        />
        <Route 
          path="/blog-posts" 
          element={<BlogPosts />} 
        />
        <Route
          path="/coming-soon" 
          element={<PageInProgress />} 
        />
      </Routes>
    </BrowserRouter>
  )
};

export default App;
