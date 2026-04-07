import React from "react";
import PixabayContext from "../context/PixabayContext";
import { useContext } from "react";

const Image = () => {
  const { imageData } = useContext(PixabayContext);

  return (
    <div className="container my-4">
      <div className="image-container">
        {imageData &&
          imageData.map((image) => (
            <div key={image.id} className="image-item">
              <img src={image.webformatURL} alt={image.tags} />
            </div>
          ))}
      </div>
    </div>
  );
};

export default Image;
