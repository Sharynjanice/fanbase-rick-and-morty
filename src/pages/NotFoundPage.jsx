import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main>
      <h1>Erreur 404</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </main>
  );
}

export default NotFoundPage;
