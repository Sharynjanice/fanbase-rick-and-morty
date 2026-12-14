import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getCharacter } from '../services/characterService';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

function CharacterDetailPage() {
  // :id dans l'URL /personnages/:id
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function loadCharacter() {
      try {
        setIsLoading(true);
        setError(null);
        // si l'id n'est pas un nombre, pas la peine d'appeler l'API
        if (isNaN(Number(id))) {
          throw new Error(`Aucun personnage ne porte l'id ${id}.`);
        }
        const data = await getCharacter(id);
        if (!ignore) setCharacter(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCharacter();
    return () => { ignore = true; };
  }, [id]);

  return (
    <main>
      <Link to="/personnages">← Retour à la liste</Link>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <article className="detail">
          <img src={character.image} alt={character.name} />
          <div>
            <h1>{character.name}</h1>
            <ul>
              <li><strong>Statut :</strong> {character.status}</li>
              <li><strong>Espèce :</strong> {character.species}</li>
              <li><strong>Genre :</strong> {character.gender}</li>
              <li><strong>Origine :</strong> {character.origin.name}</li>
              <li><strong>Lieu actuel :</strong> {character.location.name}</li>
              <li><strong>Nombre d'épisodes :</strong> {character.episode.length}</li>
            </ul>
          </div>
        </article>
      )}
    </main>
  );
}

export default CharacterDetailPage;
