import React from "react";
import "./productCard.css";

const ProductCard = ({ name, price, image, description }) => {
  return (
    <div className="productCard">
      <h2>{name}</h2>
      <img src={image} alt={name} />
      <p>{description}</p>
      <p>{price}</p>
    </div>
  );
};

export default ProductCard;
