```mermaid
sequenceDiagram
    participant main.js
    participant foodTruck.js
    participant entrees.js
    participant sideDishes.js
    participant vegetables.js
    participant purchaseButton.js
    participant transientData.js
    participant sales.js
    participant API

    main.js ->> foodTruck.js: renderAllHTML() is invoked which invoked to render the main HTML to the DOM. <br> This invokes FoodTruck() to generate the HTML string.


    foodTruck.js ->> entrees.js: Invokes the entrees() function for entree HTML

    entrees.js ->> API: Fetches the entrees objects from the JSON database.
    API -->> entrees.js: returns entree objects from JSON database.
    entrees.js -->> foodTruck.js: returns HTML of radio buttons for each entree option.
    

    foodTruck.js ->> vegetables.js: Invokes the Veggies() function for vegetables HTML

    vegetables.js ->> API: Fetches the vegetables objects from the JSON database.
    API -->> vegetables.js: returns vegetables objects from JSON database.
    vegetables.js -->> foodTruck.js: returns HTML of radio buttons for each vegetables option.


    foodTruck.js ->> sideDishes.js: Invokes the Sides() function for sides HTML

    sideDishes.js ->> API: Fetches the sides objects from the JSON database.
    API -->> sideDishes.js: returns sides objects from JSON database.
    sideDishes.js -->> foodTruck.js: returns HTML of radio buttons for each sides option.

    foodTruck.js->>sales.js: Invokes the sales() function for an HTML of all of the orders that have been placed.

    sales.js->>API: Fetches the purchases from the JSON database.
    API -->> sales.js: returns purchase objects from the database.
    sales.js -->> foodTruck.js: Returns an HTML unordered list of the purchases that have been made.

    foodTruck.js ->> purchaseButton.js: Gets the HTML for the purchase button.
    purchaseButton.js -->> foodTruck.js: returns HTML for the purchase button.

    foodTruck.js -->> main.js: returns HTML for the site. This HTML is then rendered to the DOM.

    entrees.js ->> transientData.js: When an entree selection is made the setEntreeId() function is invoked. <br> transientState.entreeId is then set to the Id of the selected entree.

    sideDishes.js ->> transientData.js: When a side dish selection is made the setSideId() function is invoked. <br> transientState.sideId is then set to the Id of the selected side dish.

    vegetables.js ->> transientData.js: When a vegetable selection is made the setVegetableId() function is invoked. <br> transientState.vegetableId is then set to the Id of the selected vegetable.

    purchaseButton.js ->> transientData.js: When the purchase button is clicked the placeOrder() function is invoked.

    transientData.js ->> API: If all selections have been made the transientState is then posted the purchases array of the JSON database.

    transientData.js ->> main.js: renderAllHTML() is then invoked to have the HTML rerendered to show the updated list of orders.


```