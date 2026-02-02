import React from "react";
import "./ProductGrid.css";
import ProductCard from "../productCard/productCard";

const ProductDisplay = ({ products }) => {
  return (
    <div className="productGrid">
      {products.map((item, index) => (
        <ProductCard key={index} {...item} />
      ))}
    </div>
  );
};

export default ProductDisplay;
