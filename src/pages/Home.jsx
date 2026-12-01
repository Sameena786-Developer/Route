
import '../App.css';
import { MapPinned } from 'lucide-react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="app">

      {/* Navbar Section */}
      <header className="navbar">

        {/* Brand Logo */}
        <Link to="/" className="brand">
          <span className="brand-icon">
            <MapPinned size={25} />
          </span>

          <span>Intelligent Route Planner</span>
        </Link>

        {/* Navigation Links */}
        <nav className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/routes">My Routes</Link>
          <Link to="/map">Route Map</Link>
          <Link to="/about">About</Link>
        </nav>

        {/* Navbar Button */}
        <Link to="/map" className="nav-cta">
          Plan a Route
        </Link>

      </header>

      {/* Main Section */}
      <main className="main-content">

        {/* Hero Section */}
        <section className="hero-section">

          <div className="hero-content">

            <span className="hero-label">
              INTELLIGENT DELIVERY PLANNING
            </span>

            <h1>
              Plan <span>Smarter.</span> Deliver Faster.
            </h1>

            <p>
              Optimize your delivery routes intelligently,
              reduce travel time, and find efficient paths
              for multiple destinations.
            </p>

            {/* Hero Buttons */}
            <div className="hero-buttons">

              <Link to="/dashboard" className="primary-btn">
                Get Started
              </Link>

              <Link to="/about" className="secondary-btn">
                Explore Features
              </Link>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Home;
