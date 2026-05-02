import { setEntreeId } from "./transientData.js"

export const entrees = async () =>{
    const allEntrees = await fetch("http://localhost:8088/entrees").then(res => res.json())
    let html = `<h2>Entrees</h2>`

    const entreeRadio = allEntrees.map((entree)=>{
        return `
        <div>
            <input type = "radio" name = "entrees" value = "${entree.id}"/>${entree.name}
        </div>
        `
    })
    html += entreeRadio.join("")
    return html
}

//handler for setting the entree choice
const handleEntreeChoice = (event) =>{
    if(event.target.name === "entrees"){
        setEntreeId(parseInt(event.target.value))
    }
}

document.addEventListener("change",handleEntreeChoice)