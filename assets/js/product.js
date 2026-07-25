import { updateCartCount } from "./utils.js";
// mobile menu toggle
const mobileBtn = document.getElementById("mobile-btn")
const mobileMenu = document.getElementById("mobile-menu")

mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden")
    mobileMenu.classList.toggle("flex")
});

// targeting the add to cart button
const addToCartBtn = document.getElementById('addToCartBtn');

// adding an event listener to it and creating a variable to read  the dataset attributes
addToCartBtn.addEventListener("click", () => {
      const product = {
        id: addToCartBtn.dataset.id,
        name: addToCartBtn.dataset.name,
        price: addToCartBtn.dataset.price,
        image: addToCartBtn.dataset.image,
        quantity: 1
      }
    //   logging to see if the properties value in the html shows in the console
    console.log(addToCartBtn.dataset.name);
    console.log(addToCartBtn.dataset.price);
    console.log(addToCartBtn.dataset.image);

    // checking if the product already exists in the cart
   const cart = JSON.parse(localStorage.getItem("cart")) || [];

//checking the cart array to know if the product id matches any item id in the cart array
let existingProduct = cart.find(item => item.id === product.id)

// an if statement to check if the product already exists and if it doesn't we push the new product
if(existingProduct) {
    existingProduct.quantity += 1;
} else {
    cart.push(product)
}

// saving the product
localStorage.setItem("cart", JSON.stringify(cart))
console.log(cart);

// calling the function to update the cart number after definining the function in utils.js
 updateCartCount()
})
// calling the update to cart outside the click event listener so that cart stays updated not only when the user clicks on the add to cart btn
updateCartCount();