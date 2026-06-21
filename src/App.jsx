import React, { useState } from "react";
import "./App.css";

const App = () => {
  const images = [
    "https://i0.wp.com/picjumbo.com/wp-content/uploads/beautiful-nature-mountain-scenery-with-flowers-free-photo.jpg?w=2210&quality=70",
    "https://www.pixelstalk.net/wp-content/uploads/2016/07/Desktop-hd-3d-nature-images-download.jpg",
    "https://images.pexels.com/photos/236047/pexels-photo-236047.jpeg?cs=srgb&dl=clouds-cloudy-countryside-236047.jpg&fm=jpg",
    "https://static.vecteezy.com/system/resources/previews/030/341/827/non_2x/large-lonely-tree-with-green-natural-leaves-on-the-field-free-photo.jpg",
    "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",
    "https://static.vecteezy.com/system/resources/thumbnails/054/880/166/small_2x/thriving-tree-in-lush-green-environment-nature-conservation-and-protection-concept-free-photo.jpeg"
  ];

  const [index, setIndex] = useState(0);

  const moveLeft = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const moveRight = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="gallery-container">
      <h1>Interactive Image Gallery</h1>

      <div className="gallery">
        <button onClick={moveLeft}></button>

        <img
          src={images[index]}
          alt="gallery"
        />

        <img
          src={images[(index + 1) % images.length]}
          alt="gallery"
        />

        <img
          src={images[(index + 2) % images.length]}
          alt="gallery"
        />

        <button onClick={moveRight}></button>
      </div>
    </div>
  );
};

export default App;