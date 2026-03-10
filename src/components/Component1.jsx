import React, { useContext } from "react";
// Ensure this name matches exactly what is in context.js
import { CountContext } from "../context/context"; 

const Component1 = () => {
    // Changed counterContext to CountContext
    const value = useContext(CountContext);

    return (
        <div>
            {/* Accessing the count property from the value object */}
            {value.count}
        </div>
    )
}

export default Component1;