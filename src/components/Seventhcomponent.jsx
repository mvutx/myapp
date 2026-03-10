import { useState } from "react";

const Seventhcomponent = () =>{

    // The useState() enables us create dynamic websites whereby it usually has a start/initial state followed by a state that get show when some effect happen  on our webites 
    const [number, setNumber] =useState(10)
    return(
        <div className="Seventhcomponent">
            {/*Below we bind value for number  */}
            <h1>Welcome to my seventh component</h1>
            <h2>Current number is: {number}</h2>

            {/*call the SetNumber function to updatethe number after a click. */}
            <button onClick={() => setNumber(20)}>Click to update the number</button>
            
        </div>
    )
}

export default Seventhcomponent;