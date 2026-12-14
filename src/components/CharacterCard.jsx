import { Link } from 'react-router';

function CharacterCard({ character }) {
  return (
    <article className="card">
      <img src={character.image} alt={character.name} />
      <h2>
        <Link to={`/personnages/${character.id}`}>{character.name}</Link>
      </h2>
      <p>{character.species} - {character.status}</p>
    </article>
  );
}

export default CharacterCard;
