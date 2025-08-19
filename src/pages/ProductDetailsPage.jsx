import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const ProductDetailsPage = () => {
  const params = useParams();
  const [product, setProduct] = useState([]);
  useEffect(() => {
    if (!params.id) return;

    fetch(`https://node-20250302.vercel.app/api/products/${params.id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [params]);

  if (product.length == 0) return <div>Loading...</div>;

  return (
    <div>
      <h1>Products Details Page</h1>
      <ul>
        <li>Name: {product.name}</li>
        <li>Brand: {product.brand}</li>
        <li>Category: {product.category}</li>
        <li>Price: {product.price}</li>
      </ul>
    </div>
  );
};

export default ProductDetailsPage;
