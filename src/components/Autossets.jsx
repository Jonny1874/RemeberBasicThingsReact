import React, { useState } from "react";

const MyComponent = () => {
    
    const [car, setCar] = useState({year: 2024,
                                    make: "Ford",
                                    model: "Mustang"})

const handleYearChange = (event) => {
    setCar(C => ({...car, year: event.target.value}));
}

const handleMakeChange = (event) => {
    setCar(C => ({...car, make: event.target.value}));
}

const handleModelChange = (event) => {
    setCar(C => ({...car, model: event.target.value}));
}

    return (<div>
        <p>Your fovorite car is: {car.year} {car.make} {car.model}</p>

        <input className="w-48 block px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" type="number" value={car.year} onChange={handleYearChange}></input>
        <input className="w-48 block px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" type="text" value={car.make} onChange={handleMakeChange}></input>
        <input className="w-48 block px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" type="text" value={car.model} onChange={handleModelChange}></input>
    </div>)
}
export default MyComponent