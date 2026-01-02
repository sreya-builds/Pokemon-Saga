import "./PokemonCard.css";

function PokemonCard({ pokemon }) {
  const type = pokemon.types[0].type.name;

  return (
    <div className={`card ${type}`}>
      <div className="image-box">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
        />
      </div>

      <h2>{pokemon.name}</h2>
      <p className="type">{type}</p>
    </div>
  );
}

export default PokemonCard;
