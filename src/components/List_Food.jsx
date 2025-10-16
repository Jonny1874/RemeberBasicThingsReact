import React, {useState} from "react";

function TheFruits() {

    const [foods, setFoods] = useState(["Apple", "Orange", "Banana"]);

    function handleAddFood(){
const newFood = document.getElementById("foodInput").value;
document.getElementById("foodInput").value ="";

     setFoods(f => [... f, newFood]);
    }

    function handleRemoveFood(index){

        setFoods(foods.filter((_, i) => i !== index))
    }

    return (<div>
        <h2>List of food</h2>
        <ul className="list-disc list-inside m-2">
            {foods.map((food, index) => 
            <li  className="cursor-pointer" key={index} onClick={() => handleRemoveFood(index)}>{food}</li>)}
        </ul>
        <input className="flex justify-self-center" type="text" id="foodInput" placeholder="Enter food name"/>
        <button className="cursor-pointer flex justify-self-center focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"  onClick={handleAddFood}>Add Food</button>
    </div>

    )
}

export default TheFruits;