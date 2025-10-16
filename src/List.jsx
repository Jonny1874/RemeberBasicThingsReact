//Importacion de css
import './index.css'; // Ajusta la ruta
//---------------funcion-----------------------------

const List = (props) => {
  //------------Arreglo de objetos------------------
  //-------------Fruits------------------------------
  const categoryFruits = props.category;

  const fruits = [
    { id: 1, name: "apple", calories: 95 },
    { id: 2, name: "orange", calories: 45 },
    { id: 3, name: "banana", calories: 105 },
    { id: 4, name: "coconut", calories: 159 },
    { id: 5, name: "pineaple", calories: 37 },
  ];

  // ordena el arreglo de objeto name con las funciones "sort" y "localcompare"
  fruits.sort((a, b) => a.name.localeCompare(b.name));
 
//Iteracion con el obejeto utilizando la funcion 'map'
  
 const listItems = fruits.map((fruit) => (
    <li key={fruit.id}>
      {fruit.name}: &nbsp;
      {fruit.calories}
    </li>
  ));

  
//----------------------------vegetables------------------------------------------
  const categoryVegetables = props.categoryVegetables;
  const vegetables = [
    { id: 1, name: "apio", calories: 95 },
    { id: 2, name: "ovocado", calories: 45 },
    { id: 3, name: "peepers", calories: 105 },
    { id: 4, name: "tomatoe", calories: 159 },
    { id: 5, name: "lettece", calories: 37 },
  ];
 
// Filtrar y mapear verduras
  const lowCalVegetables = vegetables.filter((veget) => veget.calories < 100);
  
  const listVegetables = lowCalVegetables.map((veget) => ( // Usé "veget" como nombre consistente
    <li key={veget.id}>
      {veget.name}: &nbsp;
      {veget.calories}
    </li>));
//-----------------------Retorno de objetos----------------------------- 
  return (
    <>
      <div>
        <h3 className="list-category">{categoryFruits}</h3>
         <ul className='list-Items'>
        {listItems} 
        </ul>
      </div>
<div>
    <h3 className="listCat-veg">{categoryVegetables}</h3>
    <ul className='list-vegeb'>
        {listVegetables}
    </ul>
</div>
    </>
  );
};

export default List;
//--------------------comentarios Adicionales------------------------------
//fruits.sort((a, b) => a.name.localeCompare(b.name)); // ALPHABETICAL
//fruits.sort((a, b) => b.name.localeCompare(a.name)); // REVERSE ALPHABETICAL
//fruits.sort((a, b) => a.calories - b.calories); // NUMERIC
//fruits.sort((a, b) => b.calories - a.calories); // REVERSE NUMERIC
//*&nbsp; sirve para colocar un espacio en cada caracter