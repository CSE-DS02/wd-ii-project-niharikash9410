let cartCount = localStorage.getItem("cartCount") || 0;

function updateCart() {
    let cart = document.getElementById("cart-count");

    if(cart){
        cart.innerText = cartCount;
    }
}

function addToCart() {
    cartCount++;

    localStorage.setItem("cartCount", cartCount);

    updateCart();

    alert("Item Added To Cart");
}

window.onload = updateCart;
function searchRestaurant() {

    let input =
        document.getElementById("search")
        .value
        .toLowerCase();

    let cards =
        document.querySelectorAll(".restaurant-grid .card");

    cards.forEach(card => {

        let name =
            card.querySelector("h3")
            .innerText
            .toLowerCase();

        if(name.includes(input)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }
    });
}