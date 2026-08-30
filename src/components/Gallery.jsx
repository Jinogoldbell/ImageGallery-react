import React, { Fragment } from "react";
import ImageCard from "./ImageCard.jsx";
import imageData from "../imageData.js";
import "./Gallery.css";

// Parent component: maps over imageData and passes each object's
// fields down to ImageCard via props. Adding an entry to imageData
// is the only change ever needed to show a new image — this file
// never needs to change.
function Gallery() {
  return (
    <Fragment>
      <header className="gallery-header">
        <h1>Image Gallery</h1>
        <p>{imageData.length} photos · responsive grid layout</p>
      </header>

      <main className="gallery-grid">
        {imageData.map((image) => (
          <ImageCard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </main>
    </Fragment>
  );
}

export default Gallery;
