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

    main.js ->> foodTruck.js: renderAllHTML() is invoked to create the main HTML for the site and render it to the DOM

    foodTruck.js ->> 
```