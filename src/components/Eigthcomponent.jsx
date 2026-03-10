import { useState } from "react";
const Eigthcomponent = ()=>{
    const [weight, setWeight] = useState(50)
    
    return(
        <div className="Eigthcomponent">
            <h1>Welcome to my Eigthcomponent</h1>
            <h2>Current weight is: {weight} kgs</h2>

            <button onClick={ () => setWeight(55)}> Click to update weight</button>

        </div>
    )
}

export default Eigthcomponent;

// Create a Sixthcomponent.jsx. Inside of it, have the useState with the initial value of weight being 50Kgs, have a button to update the weight to 55kgs when the button is clicked. Render the component on App.js.