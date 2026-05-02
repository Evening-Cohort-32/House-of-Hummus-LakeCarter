import { FoodTruck } from "./FoodTruck.js"

const mainContainer = document.querySelector("#container")

const renderAllHTML = async () => {
    mainContainer.innerHTML = await FoodTruck()
}

renderAllHTML()

document.addEventListener("orderSubmitted",(event =>{
    console.log("Order submitted re-rendering HTMl")
    renderAllHTML()
}))