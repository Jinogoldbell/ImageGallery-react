import React, { Fragment } from "react";
import "./ImageCard.css";

// Reusable, presentation-only component.
// It only knows about the props it receives — nothing about
// the array or where the data comes from.
function ImageCard({ url, title, description }) {
  return (
    <div className="image-card">
      <img className="image-card__img" src={url} alt={title} loading="lazy" />
      {/* Fragment groups the text block without adding an extra
          wrapper element to the DOM */}
      <Fragment>
        <div className="image-card__body">
          <h3 className="image-card__title">{title}</h3>
          <p className="image-card__description">{description}</p>
        </div>
      </Fragment>
    </div>
  );
}

export default ImageCard;
