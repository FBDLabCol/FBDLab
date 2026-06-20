import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import { GameLayout } from './components/GameLayout';
import { HomeScreen } from './pages/HomeScreen';
import { GameScreen } from './pages/GameScreen';
import { MapScreen } from './pages/MapScreen';
import { VezirScreen } from './pages/VezirScreen';
import { SultanScreen } from './pages/SultanScreen';

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route element={<GameLayout />}>
            <Route path="/game" element={<GameScreen />} />
            <Route path="/map" element={<MapScreen />} />
            <Route path="/vezir" element={<VezirScreen />} />
            <Route path="/sultan" element={<SultanScreen />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}
