import { useEffect, useState } from "react";

function MyPokemon() {
  const [pokemon, setPokemon] = useState(null);
  const [pokemonName, setPokemonName] = useState("");

  // ✅ fetchPokemon DEFINIDA FUERA del useEffect - ACCESIBLE para el onClick
  const fetchPokemon = async () => {
    const nameToSearch = pokemonName.trim().toLowerCase();
    if (!nameToSearch) return;
    
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameToSearch}`);
      const data = await response.json();
      setPokemon(data);
    } catch (error) {
      console.error("Error fetching pokemon:", error);
      alert("Pokémon no encontrado!");
    }
  };

  // useEffect solo para carga inicial (opcional)
  useEffect(() => {
    // Cargar un pokemon por defecto al inicio
    fetch("https://pokeapi.co/api/v2/pokemon/ditto")
      .then(res => res.json())
      .then(data => setPokemon(data));
  }, []);

  return (
    <div className="flex justify-center items-center">
        
      <input 
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-100 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        type="text" 
        value={pokemonName}
        onChange={(e) => setPokemonName(e.target.value)}
        placeholder="Enter pokemon name" 
      />
      
      {/* ✅ AHORA fetchPokemon ESTÁ DEFINIDA y es accesible */}
      <div className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">
      <button onClick={fetchPokemon}>Fetch pokemon</button>
      </div>
      {/* Mostrar datos del pokemon si existe */}
      {pokemon && (
        <div className="flex justify-center items-center">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{pokemon.name}</h2>
          <p className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">ID: {pokemon.id}</p>
          <img 
            src={pokemon.sprites.front_default} 
            alt={`${pokemon.name} sprite`}
            style={{ display: "block" }}
          />
        </div>
      )}
    </div>
  );
}

export default MyPokemon;