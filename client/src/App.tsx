import { Routes, Route } from 'react-router-dom';
import MainMenu from './screens/MainMenu';
import CareerScreen from './screens/CareerScreen';
import CharacterCreation from './screens/CharacterCreation';
import GameLayout from './components/GameLayout';

/**
 * Gridiron Legacy - Main Application Component
 * 
 * The game architecture mirrors the journey of a football player:
 * - Clear structure with defined paths
 * - Modular systems that work together
 * - Every component has a purpose
 * 
 * Just like in football, execution matters. Let's build something legendary.
 */

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/create" element={<CharacterCreation />} />
        <Route path="/career" element={<GameLayout><CareerScreen /></GameLayout>} />
      </Routes>
    </div>
  );
}

export default App;
