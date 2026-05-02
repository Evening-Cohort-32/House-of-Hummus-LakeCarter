import { setSideId } from "./transientData.js"

export const Sides = async () => {
const allSides = await fetch("http://localhost:8088/sides").then(res => res.json())
let html = `<h2>Sides</h2>`
const sidesRadio = allSides.map((side) =>{
    return`
    <div>
        <input type ="radio" name = "sides" value = "${side.id}"/>${side.title}
    </div>
    `
})
    html += sidesRadio.join("")
    return html
}

//handler for side dish choice
const handleSideDishChoice = (event) =>{
    if(event.target.name === "sides"){
        setSideId(parseInt(event.target.value))
    }
}

document.addEventListener("change", handleSideDishChoice)