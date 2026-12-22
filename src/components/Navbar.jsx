import { useState } from 'react';
import Accueil from '../pages/Accueil.jsx'
import Films from '../pages/Film.jsx'
import Favoris from '../pages/Favoris.jsx'
import AjouterFilm from '../pages/ajouter.jsx'

import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <BrowserRouter>

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid px-3">
          <NavLink className="navbar-brand fw-bold py-1" to="/">
            CINÉ+
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarNav"
            aria-expanded={isMenuOpen}
            aria-label="Afficher le menu"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className={`collapse navbar-collapse${isMenuOpen ? ' show' : ''}`}
            id="navbarNav"
          >
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink
                  end
                  to="/"
                  className={({ isActive }) =>
                    `nav-link small ${isActive ? 'text-warning' : 'text-secondary'}`
                  }
                >
                  Accueil
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/films"
                  className={({ isActive }) =>
                    `nav-link small ${isActive ? 'text-warning' : 'text-secondary'}`
                  }
                >
                  Films
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/ajouter-film"
                  className={({ isActive }) =>
                    `nav-link small ${isActive ? 'text-warning' : 'text-secondary'}`
                  }
                >
                  Ajouter
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/favoris"
                  className={({ isActive }) =>
                    `nav-link small ${isActive ? 'text-warning' : 'text-secondary'}`
                  }
                >
                  Favoris
                </NavLink>
              </li>
              <li className="nav-item d-flex align-items-center">
                <span
                  className="badge rounded-pill bg-warning text-dark me-1"
                  aria-hidden="true"
                >
                  0
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/films" element={<Films />} />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="/ajouter-film" element={<AjouterFilm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          CINÉ+
        </Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">
            Accueil
          </Link>
          <Link className="nav-link" to="/film">
            Films
          </Link>
        </div>
      </div>
    </nav>
  );
}