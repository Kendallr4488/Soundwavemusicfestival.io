
let cart = [];


// EVENT DETAILS

function bookEvent(eventName) {

    document.getElementById("eventMessage").textContent =
        "You selected " + eventName +
        ". Event booking is a demonstration only.";

}


// ADD MUSIC TO CART

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

}


// UPDATE SHOPPING CART

function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.length;

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    document.getElementById("cartTotal").textContent =
        "Total: $" + total.toFixed(2);

    document.getElementById("cartMessage").textContent =
        "Item added to your cart!";

}


// CHECKOUT

function checkout() {

    if (cart.length === 0) {

        document.getElementById("cartMessage").textContent =
            "Your cart is empty.";

        return;

    }

    document.getElementById("cartMessage").textContent =
        "Thank you for shopping! This is a demo checkout. No payment was taken.";

    cart = [];

    updateCart();

}
