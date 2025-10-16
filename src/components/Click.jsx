import React, {useState, useEffect, useRef} from "react";

function MyComponent(){

    const inputRef = useRef(null);

    useEffect(() => {
        console.log("COMPONENT RENDERED")
    });
 
    function handleClick(){

        inputRef.current.focus();
        inputRef.current.style.backgroundColor = "yellow";
    }

return (
    <div>
        <button className=" text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" onClick={handleClick}>
            Click me!
        </button>
        < input ref={inputRef}/>
    </div>
)

}

export default MyComponent