import { useState } from "react";
import RestaurantCard from "./RestaurantCard";
import "./style.css";

function App() {
  const [cart, setCart] = useState(0);

  return (
    <div>
      <header className="navbar">
        <h1>Swiggy Clone</h1>
        <h2>Cart: {cart}</h2>
      </header>

      <div className="restaurant-grid">
        <RestaurantCard
          image="/pizza.jpg"
          name="Domino's Pizza"
          price="₹299"
          addToCart={() => setCart(cart + 1)}
        />

        <RestaurantCard
          image="/biryani.jpg"
          name="Meghana Foods"
          price="₹250"
          addToCart={() => setCart(cart + 1)}
        />

        <RestaurantCard
          image="/bakery.avif"
          name="Donald's Bakery"
          price="₹150"
          addToCart={() => setCart(cart + 1)}
        />

        <RestaurantCard
          image="/subway.jpg"
          name="Subway"
          price="₹200"
          addToCart={() => setCart(cart + 1)}
        />
      </div>
    </div>
  );
}

export default App;