import { NavLink } from 'react-router';

// NavLink ajoute tout seul la classe "active" et aria-current="page" sur le lien de la page actuelle
function NavBar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <span className="logo">FanBase</span>
      <ul>
        <li>
          <NavLink to="/" end>Accueil</NavLink>
        </li>
        <li>
          <NavLink to="/personnages">Personnages</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
