import React, {useState} from "react";

function ColorPicker(){

    const [color, setColor] = useState("#ffffff")

    function handleColorChange(event){
       setColor(event.target.value);
    }

    return(<div className="color-picker-container">
           <h1 className="bg-cyan-950 text-2xl text-red-500">Color picker</h1>
           <div className="color-display" style={{backgroundColor: color}}>
               <p>select a color: {color}</p>
           </div>
           <label>Select a color:</label>
           <input  className="-translate-x-px transform bg-teal-400 h-6 w-8 ml-auto text-center" type="color" value={color} onChange={handleColorChange}/>
    </div>)
}
export default ColorPicker