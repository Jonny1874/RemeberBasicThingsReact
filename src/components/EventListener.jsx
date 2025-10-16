import React from "react";
//import ReactDOM from 'react-dom/client'

//const root = ReactDOM.createRoot(document.getElementById('root'))

function Greeting() {
  const married = false;

  return <h1>{married ? "estoy casado 🤫" : "no estoy casado🙂"}</h1>;
}

function Greeting2() {
  const user = {
    firstName: "ryan",
    lastName: "Ray",
  };
  return <h1>{JSON.stringify(user)}</h1>;
}
function Greating3() {
  function Suma(x, y) {
    return x + y;
  }
  return(
    <div>
        <h1>{Suma(10, 30)}</h1>
    </div>
  );
}
// root.render(<Greeting />)

//export default Greeting
export default Greating3;
