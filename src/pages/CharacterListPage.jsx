import { useEffect, useState } from 'react';
import { getCharacters } from '../services/characterService';
import CharacterCard from '../components/CharacterCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import SearchForm from '../components/SearchForm';

function CharacterListPage() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    let ignore = false;
    async function loadCharacters() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getCharacters(page, name, status);
        if (!ignore) {
          setCharacters(data.results);
          setTotalPages(data.info.pages);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCharacters();
    // évite de mettre à jour l'état si la page a changé entre temps
    return () => { ignore = true; };
  }, [page, name, status]);

  // quand on change la recherche, on revient à la page 1
  function handleNameChange(value) {
    setName(value);
    setPage(1);
  }

  function handleStatusChange(value) {
    setStatus(value);
    setPage(1);
  }

  return (
    <main>
      <h1>Personnages</h1>

      <SearchForm
        name={name}
        status={status}
        onNameChange={handleNameChange}
        onStatusChange={handleStatusChange}
      />

      {/* les 3 états : chargement, erreur, liste vide */}
      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : characters.length === 0 ? (
        <p className="empty">Aucun personnage trouvé.</p>
      ) : (
        <section className="grid">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </section>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1}>
            Précédent
          </button>
          <span>Page {page} / {totalPages}</span>
          <button type="button" onClick={() => setPage(page + 1)} disabled={page === totalPages}>
            Suivant
          </button>
        </div>
      )}
    </main>
  );
}

export default CharacterListPage;
