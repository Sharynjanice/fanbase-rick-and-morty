// Formulaire contrôlé : la valeur des champs vient des props, pas du DOM
function SearchForm({ name, status, onNameChange, onStatusChange }) {
  return (
    <form className="search-form" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="search-name">Rechercher par nom</label>
        <input
          id="search-name"
          type="search"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="ex : Rick"
        />
      </div>
      <div>
        <label htmlFor="search-status">Statut</label>
        <select
          id="search-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">Tous</option>
          <option value="alive">Vivant</option>
          <option value="dead">Mort</option>
          <option value="unknown">Inconnu</option>
        </select>
      </div>
    </form>
  );
}

export default SearchForm;
