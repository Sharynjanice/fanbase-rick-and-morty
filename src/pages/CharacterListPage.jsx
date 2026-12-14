import { useEffect, useState } from 'react';
import { getCharacters } from '../services/characterService';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import CharacterCard from '../components/CharacterCard';

function CharacterListPage() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    getCharacters().then((data) => setCharacters(data.results || [])).catch(() => setError('Impossible de charger les personnages.')).finally(() => setLoading(false));
  }, []);
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  return <main><h1>Personnages</h1><div className="character-grid">{characters.map((character) => <CharacterCard key={character.id} character={character} />)}</div></main>;
}
export default CharacterListPage;
