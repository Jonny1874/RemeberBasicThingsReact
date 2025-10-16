import React, { useState, useEffect } from "react";

const Mycomponent = () => {
  const [count, setCount] = useState(0);
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    document.title = `Count: ${count} `;
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    console.log("Event listener added");

    return () => window.removeEventListener("resize", handleResize);
    console.log("EVENT LISTENER REMOVED");
  }, []);

  useEffect(() => {
    document.title = `size: ${width} x ${height}`;
  }, [width, height])

  function addCount() {
    setCount((c) => c + 1);
  }

  function substractcount() {
    setCount((c) => c - 1);
  }

  function handleResize() {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  return (
    <>
      <p>window width: {width}px</p>
      <p>window Height: {height}px</p>
      <p className="flex justify-center text-5xl">Count: {count}</p>
      <div className="flex justify-center">
        <button
          className=" text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          onClick={addCount}
        >
          Add
        </button>
        <button
          className=" text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          onClick={substractcount}
        >
          Subtract
        </button>
      </div>
    </>
  );
};

export default Mycomponent;
