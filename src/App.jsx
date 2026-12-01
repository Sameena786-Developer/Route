
import './App.css';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import MyRoutes from './pages/MyRoutes';
import RouteMap from './pages/RouteMap';
import About from './pages/About';

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Dashboard Page */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* My Routes Page */}
        <Route path="/routes" element={<MyRoutes />} />

        {/* Route Map Page */}
        <Route path="/map" element={<RouteMap />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
