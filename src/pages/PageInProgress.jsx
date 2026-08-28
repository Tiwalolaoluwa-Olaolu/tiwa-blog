import { Link } from "react-router-dom";
import BgImg from '../assets/coming-soon-bg.jpg'

const PageInProgress = () => {
  return (
    <>
      <div className="coming-soon-page">
        <img
          className="coming-soon-bg"
          src={BgImg}
          alt="An abstract background pattern"
        />
        <div className="bg-overlay"></div>
        <div className="post-content-container"> 
          <h2 className="blog-content-title">COMING SOON</h2>
          <p>
            Welcome to a space where curiosity has no boundaries and every story begins with discovery.
          </p>
          <p>
            We’re creating a destination where technology, culinary experiences, travel, and art come together to inspire fresh ideas, uncover new perspectives, and celebrate the extraordinary in everyday life. 
          </p>
          <p>
            From the latest innovations and unforgettable flavors to hidden destinations and captivating works of art, this is where ideas come alive, stories unfold, and inspiration has no boundaries.
          </p>
          <p>
            Something exciting is on the way. Stay curious. Stay inspired. The journey begins soon.
          </p>
          <div className="btn-container">
            <Link className="prev-arrow" to='/blog-posts'>
              ←
            </Link>
            <Link className="back-home-btn" to='/'>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default PageInProgress;