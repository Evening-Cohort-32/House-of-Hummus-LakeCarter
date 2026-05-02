import { entrees } from "./Entrees.js"
import { Sales } from "./Sales.js"
import { Sides } from "./SideDishes.js"
import { Veggies } from "./Vegetables.js"

export const FoodTruck = async () => {
    const salesHTML = await Sales()
    const sidesHtml = await Sides()
    const vegetablesHTML = await Veggies()
    const entreesHtml = await entrees()

    return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>

        <article class = "entrees">
            ${entreesHtml}
        </article>

        <article class = "vegetables">
            ${vegetablesHTML}
        </article>

        <article class = "sides">
            ${sidesHtml}
        </article>

        <article>
            <button id="purchase">Purchase Combo</button>
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `
}
