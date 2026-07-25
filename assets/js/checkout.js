import {updateCartCount} from './utils.js';

const orderItems = document.getElementById("orderItems");
const orderSubtotal = document.getElementById("orderSubtotal");
const orderTax = document.getElementById("orderTax");
const orderTotal = document.getElementById("orderTotal");
const placeOrderBtn = document.getElementById("placeOrderBtn");

// creating a function to render the order summary
function renderOrderSummary() {
    // read the local storage 
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    // calling the cartcount function to update the cart count on the checkout page
    updateCartCount();
    // checking if the cart is empty and if it is we disable the place order button
    if(cart.length === 0) {
        placeOrderBtn.disabled = true;
    } else {
        placeOrderBtn.disabled = false;
    }
    //looping through the cart array andd populating the order items container
    orderItems.innerHTML = "";
    cart.forEach(item => {
     const orderItem = document.createElement("div");
        orderItem.innerHTML = `
                               <div class="flex items-center justify-between">
                                  <div class="flex  items-center gap-4">
                                    <img src="${item.image}" alt="${item.name}" class="w-20 h-30 object-contain rounded" />
                                   <div class="flex flex-col gap-3">
                                     <p class="font-bold text-2xl">${item.name}</p>
                                        <div class="flex items-center w-fit gap-2 text-xl font-semibold border border-gray-300 rounded-full px-2 py-1">
                                        <span class="text-gray-700 quantity">${item.quantity}</span>
                                        </div>
                                   </div>
                                    </div>
                                    <p class="font-bold text-2xl">$${parseFloat(item.price).toFixed(2)}</p>
                                 </div>
                              `
        orderItems.appendChild(orderItem);
    });
    // working on the order summary price
    const orderSubtotalValue = cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
    const orderTaxValue = orderSubtotalValue * 0.1;
    const orderTotalValue = orderTaxValue + orderSubtotalValue;
    // updating the order html summary price with js
    orderSubtotal.textContent = `Subtotal: $${orderSubtotalValue.toFixed(2)}`
    orderTax.textContent = `Tax: $${orderTaxValue.toFixed(2)}`
    orderTotal.textContent = `Total: $${orderTotalValue.toFixed(2)}`
};
renderOrderSummary();

// working on the place order buttton
placeOrderBtn.addEventListener("click", () => {
    // validation to check if input fields are empty
    const inputFields = ["fullName", "email", "address", "city", "cardNumber", "expiry", "cvv" ];
    const inputIsEmpty = inputFields.some(id => document.getElementById(id).value.trim() === "");
    if(inputIsEmpty) {
        alert("Please fill in all the fields");
        return;
    }
    // if the input fields arent empty, clear the cart
    localStorage.removeItem("cart");
    // update the cart count
    updateCartCount();
    // alert success
    alert("success");
    // redirect to homepage
    window.location.href = "index.html";

    // looping through each input to clear the input
    inputFields.forEach(id => document.getElementById(id).value = "");
})
renderOrderSummary();
