// Toutes les requêtes vers l'API Rick and Morty sont ici
const API_URL = 'https://rickandmortyapi.com/api';

// Récupère une page de personnages, avec un nom et un statut optionnels
export async function getCharacters(page, name, status) {
  let url = `${API_URL}/character/?page=${page}`;
  if (name) {
    url += `&name=${encodeURIComponent(name)}`;
  }
  if (status) {
    url += `&status=${status}`;
  }

  const response = await fetch(url);

  // L'API renvoie 404 quand aucun personnage ne correspond : ce n'est pas une vraie erreur
  if (response.status === 404) {
    return { info: { pages: 0 }, results: [] };
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }
  return response.json();
}

// Récupère un seul personnage avec son id
export async function getCharacter(id) {
  const response = await fetch(`${API_URL}/character/${id}`);

  if (response.status === 404) {
    throw new Error(`Aucun personnage ne porte l'id ${id}.`);
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }
  return response.json();
}
