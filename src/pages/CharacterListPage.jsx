import { useEffect, useState } from 'react';
import { getCharacters } from '../services/characterService';
import CharacterCard from '../components/CharacterCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

function CharacterListPage() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  useEffect(() => {
    let ignore = false;
    async function loadCharacters() {
      try { setIsLoading(true); setError(null); const data = await getCharacters(page); if (!ignore) { setCharacters(data.results); setTotalPages(data.info.pages); } }
      catch (err) { if (!ignore) setError(err.message); }
      finally { if (!ignore) setIsLoading(false); }
    }
    loadCharacters(); return () => { ignore = true; };
  }, [page]);
  return (
    <main><h1>Personnages</h1>
      {isLoading ? <Loader /> : error ? <ErrorMessage message={error} /> : characters.length === 0 ? <p className="empty">Aucun personnage trouvé.</p> : <section className="grid">{characters.map((character) => <CharacterCard key={character.id} character={character} />)}</section>}
      {totalPages > 1 && <div className="pagination"><button type="button" onClick={() => setPage(page - 1)} disabled={page === 1}>Précédent</button><span>Page {page} / {totalPages}</span><button type="button" onClick={() => setPage(page + 1)} disabled={page === totalPages}>Suivant</button></div>}
    </main>
  );
}
export default CharacterListPage;
