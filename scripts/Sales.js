export const Sales = async () => {
    const sales = await fetch("http://localhost:8088/purchases").then(res => res.json())

    //irritate through the orders and create an html string for each one
    let Html = ``
    let salesDivs = sales.map((sale) =>{
        return `<div>Receipt #${sale.id}</div>`
    })

    salesDivs = salesDivs.join("")

    return salesDivs
}

