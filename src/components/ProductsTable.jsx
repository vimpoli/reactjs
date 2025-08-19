import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const ProductsTable = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://node-20250302.vercel.app/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  if (products.length == 0) return <div>Loading...</div>;

  return (
    <div>
      <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: "2rem" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "5px" }}>S.No.</th>
            <th style={{ textAlign: "left", padding: "5px" }}>Name</th>
            <th style={{ textAlign: "left", padding: "5px" }}>Brand</th>
            <th style={{ textAlign: "left", padding: "5px" }}>Category</th>
            <th style={{ textAlign: "left", padding: "5px" }}>Price</th>
            <th style={{ textAlign: "left", padding: "5px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{product.name}</td>
              <td>{product.brand}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td><Link to={product.id}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsTable;
