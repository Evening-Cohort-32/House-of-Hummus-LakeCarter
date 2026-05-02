export const Veggies = async () => {
    const allVeggies = await fetch("http://localhost:8088/vegetables").then(res => res.json())

    let html = `<h2>Vegetables</h2>`
    const veggiesRadio = allVeggies.map((veg) =>{
        return `
        <div>
            <input type ="radio" name = "vegetables" value = ${veg.id}/>${veg.type}
        </div>
        `
    })
    html += veggiesRadio.join("")
    return html
}
