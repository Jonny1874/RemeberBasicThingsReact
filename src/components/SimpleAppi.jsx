import { useEffect, useState } from "react";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data));
  }, []); // El [] indica que se ejecuta solo una vez al montar

  return (
    <ul>
      {usuarios.map((u) => (
        <li key={u.id}>   
            {u.name} then your zip is {u.address.zipcode} 
        </li>
      ))}
    </ul>
  );
}

export default Usuarios;
