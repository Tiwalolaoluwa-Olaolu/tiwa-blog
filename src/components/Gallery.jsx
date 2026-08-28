import TechImg from '../assets/tech-category.jpeg';
import TravelImg from '../assets/travel-category.jpeg';
import CulinaryImg from '../assets/culinary-category.jpg';
import ArtImg from '../assets/art-category.jpg';

const Gallery = ({ onClick }) => {
  return (
    <>
      <main id="posts-container">
        <h2>Select a Category</h2>
        <section className="gallery">
          <div onClick={onClick}>
            <img 
              className="tech" 
              src={TechImg}
              alt="An image of a globe portraying a digital world" 
            />
            <p>TECH</p>
          </div>
          <div onClick={onClick}>
            <img 
              className="travel" 
              src={TravelImg} 
              alt="An image of a beach and a hat and camera depicting travel life" 
            />
            <p>TRAVEL</p>
          </div>
          <div onClick={onClick}>
            <img
              className="culinary" 
              src={CulinaryImg} 
              alt="An image of a Japanese cuisine" 
            />
            <p>CULINARY</p>
          </div>
          <div onClick={onClick}>
            <img 
              className="art" 
              src={ArtImg} 
              alt="An artwork of a young African boy beating the talking drum" 
            />
            <p>ART</p>
          </div>
        </section>
      </main>
    </>
  )
};

export default Gallery;