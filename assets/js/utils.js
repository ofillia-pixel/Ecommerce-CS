// creating  a fucntion to update cart count
export function updateCartCount() {
    // reading the cart from the local storage
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // using reduce to add up all the quantity
    const total = cart.reduce((total, item) => total + item.quantity, 0)
    // updating the text content total in each html page
    const cartCount = document.getElementById("cartCount");
    cartCount.textContent = `cart (${total})`
};