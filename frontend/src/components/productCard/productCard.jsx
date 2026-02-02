import React from "react";
import "./ProductCard.css";

const ProductCard = ({
  image,
  name,
  rating,
  reviews,
  price,
  deliveryDate,
}) => {
  return (
    <div className="productCard">
      <img src={image} alt={name} className="productCard__img" />

      <div className="productCard__body">
        <h3 className="productCard__name">{name}</h3>

        <div className="productCard__rating">
          <span className="stars">
            {"★".repeat(Math.floor(rating))}
            {"☆".repeat(5 - Math.floor(rating))}
          </span>
          <span className="reviews">({reviews})</span>
        </div>

        <div className="productCard__price">₹{price}</div>

        <div className="productCard__delivery">
          FREE delivery <span>{deliveryDate}</span>
        </div>

        <button className="productCard__btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
