import { Routes, Route } from 'react-router';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
