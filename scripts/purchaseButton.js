import { placeOrder } from "./transientData.js";

export const purchaseButton =  `<button id="purchase">Purchase Combo</button>`;

const handlePurchaseButton = (event) =>{
    if(event.target.id === "purchase"){
        placeOrder()
    }
}

document.addEventListener("click",handlePurchaseButton);
