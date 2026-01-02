import { useState } from "react";
import axios from "axios";
import PokemonCard from "./Component/PokemonCard";
import "./index.css";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");

  async function allData() {
    const response = await axios.get(
      "https://pokeapi.co/api/v2/pokemon?limit=50"
    );

    const details = await Promise.all(
      response.data.results.map(async (item) => {
        const res = await axios.get(item.url);
        return res.data;
      })
    );

    setPokemon(details);
  }

  return (
    <div className="container">
      <button onClick={allData}>Pokémon</button>

      <input
        type="text"
        placeholder="Search by type..."
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />

      <div className="cards">
        {pokemon
          .filter((p) =>
            search === "" 
              ? true 
              : p.types.some((t) => t.type.name.includes(search))
          )
          .map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
      </div>
    </div>
  );
}

export default App;

