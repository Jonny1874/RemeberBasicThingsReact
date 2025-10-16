
import React, { useState, useEffect} from "react";

function ToDoList(){
    const [task, setTask] = useState(["Eat Breakfast", "Take a shower", "walk the Dog"]);
    const [newTask, setNewTask] = useState("");

useEffect(() => {
        document.body.className = 'bg-black';
        
        // Limpiar al desmontar
        return () => {
            document.body.className = '';
        };
    }, []);


    function handleInputChange(event){
         setNewTask(event.target.value);
    }
  function addTask(){
    if(newTask.trim() !== "")        
    setTask(t => [...t, newTask]);
            setNewTask("");
  }

  function deleteTask(index){
      
    const updatedTasks = task.filter((_, i) => i !== index);
    setTask(updatedTasks);
  }

  function moveTaskUp(index){
       
    if(index > 0){
      const updatedTask = [...task];
      [updatedTask[index], updatedTask[index -1]] =
      [updatedTask[index -1], updatedTask[index]];
      setTask(updatedTask);
    }
  }

  function moveTaskDown(index){

if(index < task.length -1){
      const updatedTaskk = [...task];
      [updatedTaskk[index], updatedTaskk[index +1]] =
      [updatedTaskk[index +1], updatedTaskk[index]];
      setTask(updatedTaskk);

  }
}
 

  return(

    <div className="font-sans mt-[100px] text-center text-2xl">

        <h1 className="text-white text-[4em]">To-do-List</h1>

        <div>
            <input className="text-2xl p-2.5 border-2 border-gray-300 border-opacity-50 rounded-md text-gray-500 placeholder-gray-400 focus:outline-none focus:border-blue-400" type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={handleInputChange}
            />
        <button className="text-2xl font-bold py-2.5 px-5 text-white border-none rounded-md cursor-pointer transition-colors duration-500 ease-in-out bg-green-500 hover:bg-green-700" onClick={addTask}>Add</button>
        </div>
        <ol className="p-5">
          {task.map((task,index) => 
          <li className="text-[2rem] font-bold p-[15px] bg-[hsl(0,0%,97%)] mb-[10px] border-[3px] border-[hsla(0,0%,85%,0.75)] rounded-[5px] flex items-center" key={index}>
            <span className="flex-1">{task}</span>
            <button className="py-2 px-3 text-xl text-white ml-2.5 rounded-md bg-red-600 hover:bg-red-700" onClick={() => deleteTask(index)}>
              DELETE
            </button>
            <button className=" py-2 px-3 text-xl ml-2.5 rounded-md bg-red-600 hover:bg-red-700" onClick={() => moveTaskUp(index)}>
                   👆
            </button>
                  
            <button className="py-2 px-3 text-xl ml-2.5 rounded-md bg-red-600 hover:bg-red-700" onClick={() => moveTaskDown(index)}>
                      👇
            </button>
          </li>
          )}
        </ol>
    </div>
  )
}

export default ToDoList