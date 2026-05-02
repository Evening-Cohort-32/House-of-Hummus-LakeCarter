export const Sales = async () => {
    const sales = await fetch("http://localhost:8088/purchases?_expand=side&_expand=entree&_expand=vegetable").then(res => res.json())

    //irritate through the orders and create an html string for each one
    let Html = ``
    let salesDivs = sales.map((sale) =>{
        //calculate total cost of order
        let orderCost = sale.entree.price + sale.side.price + sale.vegetable.price
        //convert to local currency
        orderCost = orderCost.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        })


        return `<div>Receipt #${sale.id} = ${orderCost}</div>`
    })

    salesDivs = salesDivs.join("")

    return salesDivs
}

