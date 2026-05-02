let transientState = {
    id:  0,
    entreeId: 0,
    vegetableId: 0,
    sideId: 0
}

const defaultTransientState = {
    id:  0,
    entreeId: 0,
    vegetableId: 0,
    sideId: 0
}

export const setEntreeId = (entreeId) =>{
    transientState.entreeId = entreeId
}

export const setVegetableId = (vegID) =>{
    transientState.vegetableId = vegID
}

export const setSideId = (sideId) =>{
    transientState.sideId = sideId
}

export const placeOrder = async () =>{
    //Check is selections have been made
    if(transientState.entreeId != 0 && transientState.vegetableId != 0 && transientState.sideId != 0){
        debugger
    //Create Post options
    const postOptions = {
        method: "POST",
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify(transientState),
    }

    //Send the transientState to the API
    const response = await fetch("http://localhost:8088/purchases", postOptions)

    //After data is posted to the API re-render the HTML to show the orders
    const customEvent = new CustomEvent ("orderSubmitted")
    document.dispatchEvent(customEvent)
    //clear user choices after order has been placed
    transientState = defaultTransientState
    }
    else window.alert("Please make sure you made all your meal selections")
}