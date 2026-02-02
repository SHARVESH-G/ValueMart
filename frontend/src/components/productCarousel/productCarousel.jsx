import React, { useEffect, useMemo, useState } from "react";
import "./ProductCarousel.css";

const ProductCarousel = ({ products }) => {
  const items = useMemo(() => {
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5);
  }, [products]);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="carousel">
      <div
        className="carousel__track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {items.map((item, i) => (
          <div className="carousel__item" key={i}>
            <img src={item.image} alt={item.name} />
            <div className="carousel__price">
              ₹{item.price}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCarousel;
