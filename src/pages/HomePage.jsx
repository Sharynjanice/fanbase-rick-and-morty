import { Link } from 'react-router';

function HomePage() {
  return (
    <main>
      <h1>Bienvenue sur FanBase</h1>
      <p>
        Ce site permet de découvrir les personnages de la série Rick and Morty,
        grâce à l'API publique rickandmortyapi.com.
      </p>
      <Link to="/personnages">Voir les personnages</Link>
    </main>
  );
}

export default HomePage;
