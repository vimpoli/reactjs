import React, { useState } from "react";
import "./App.css";

function Card(props) {
  const { name, brand, price=100 } = props;
  const [favourite, setFavourite] = useState(false);

  return (
    <div className="card">
      <h1>{name}</h1>
      <p>{price}</p>
      <p>{brand}</p>
      <button onClick={() => setFavourite(!favourite)}>
        {favourite ? "Favourite" : "Not Favourite"}
      </button>
    </div>
  );
}

export default Card;
