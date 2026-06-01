function RestaurantCard({ image, name, price, addToCart }) {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p>{price}</p>

      <button onClick={addToCart}>
        Add To Cart
      </button>
    </div>
  );
}

export default RestaurantCard;