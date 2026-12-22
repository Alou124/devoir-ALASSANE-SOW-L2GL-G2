import './App.css'
import FilmCard from './components/FilmCard';
import Accueil from './pages/Accueil';
import Navbar from './components/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/film" element={<FilmCard />} />
      </Routes>
    </BrowserRouter>
  );
}

