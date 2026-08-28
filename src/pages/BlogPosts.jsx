import { useNavigate } from 'react-router-dom';
import '../Posts.css';
import Footer from '../components/Footer';
import Gallery from '../components/Gallery';
import Header from '../components/Header';

const BlogPosts = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/coming-soon');
  }

  return (
    <>
      <Header />
      <Gallery onClick={handleClick} />
      <Footer />
    </>
  )
};

export default BlogPosts;