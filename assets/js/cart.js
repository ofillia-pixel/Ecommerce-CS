import {updateCartCount} from "./utils.js";

const emptyCart = document.getElementById("emptyCart");
const cartItems = document.getElementById("cartItems");
const cartSummary = document.getElementById("cartSummary");
const subtotal = document.getElementById("subtotal");
const tax = document.getElementById("tax");
const total = document.getElementById("total");

// creating the render task function
function renderTask() {
    // checking items on the array 
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    // calling the updatecartcount function
    updateCartCount();
    // an if statement to check if the cart is empty, populate it with empty array else populate it with cart items and summary
    if(cart.length === 0) {
        emptyCart.classList.remove("hidden");
        cartItems.classList.add("hidden");
        cartSummary.classList.add("hidden");
    } else {
         emptyCart.classList.add("hidden");
        cartItems.classList.remove("hidden");
        cartSummary.classList.remove("hidden")
        // populating thev cart items container
          cartItems.innerHTML = "";
          cart.forEach((item, index) => {
            // code to populate each cart item
            const cartItem = document.createElement("div");
            cartItem.innerHTML = `
                                 <div class="flex items-center w-190 justify-between">
                                  <div class="flex  items-center gap-4">
                                    <img src="${item.image}" alt="${item.name}" class="w-30 h-40 object-contain rounded" />
                                   <div class="flex flex-col gap-3">
                                     <p class="font-bold text-3xl">${item.name}</p>
                                        <div class="flex items-center w-fit gap-2 text-xl font-semibold border border-gray-300 rounded-full px-2 py-1">
                                        <button class="text-gray-500 hover:text-gray-700 decrease-btn" >-</button>
                                        <span class="text-gray-700 quantity">${item.quantity}</span>
                                        <button class="text-gray-500 hover:text-gray-700 increase-btn" >+</button>
                                        </div>
                                   </div>
                                    </div>
                                    <p class="font-bold text-2xl">$${parseFloat(item.price).toFixed(2)}</p>
                                 </div>
                                `
            cartItems.appendChild(cartItem);
            // targeting the decrease increase and quantity buttons
            const decreaseBtn = cartItem.querySelector(".decrease-btn");
            const increaseBtn = cartItem.querySelector(".increase-btn");
            const quantitySpan = cartItem.querySelector(".quantity");
        // An if statement to decrease or increase the qantity and to remove the item if it's  empty  
          decreaseBtn.addEventListener("click", () => {
            if(item.quantity > 1) {
                item.quantity--;
                quantitySpan.textContent = item.quantity;
            } else {
                cart.splice(index, 1);
            }
            localStorage.setItem("cart", JSON.stringify(cart));
            renderTask();
            updateCartCount();
          });
          increaseBtn.addEventListener("click", () => {
                item.quantity++;
                quantitySpan.textContent = item.quantity;
                 localStorage.setItem("cart", JSON.stringify(cart));
                  renderTask();
                 updateCartCount();
            }); 
         })
         //   calculating the subtotal, tax and total after the for each
        const subtotalValue = cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
        const taxValue = subtotalValue * 0.1;
        const totalValue = subtotalValue + taxValue;
        // updating the html with the calculated values
        subtotal.textContent = `Subtotal: $${subtotalValue.toFixed(2)}`;
        tax.textContent = `Tax (10%): $${taxValue.toFixed(2)}`;
        total.textContent = `Total: $${totalValue.toFixed(2)}`;
    }   
}
renderTask();
updateCartCount();