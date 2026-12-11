import { useState } from "react";
import "./Home.css";
import Hero from "./Hero";
import SearchBar from "./SearchBar";
import Cards from "./Categories";


function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home">

      <nav className="navbar">
      

       
        <div className="logo">
          <h1>Job<span>Nexa</span></h1>
        </div>

       
        <button
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

    
        <div className={`nav-menu ${menuOpen ? "active" : ""}`}>

          <div className="links">
            <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#" onClick={() => setMenuOpen(false)}>Find Jobs</a>
            <a href="#" onClick={() => setMenuOpen(false)}>Companies</a>
          </div>

          <div className="button">
            <button onClick={() => setMenuOpen(false)}>Login</button>
            <button onClick={() => setMenuOpen(false)}>Sign Up</button>
          </div>

        </div>

      </nav>
      <Hero/>
      <SearchBar/>
      <Cards/>

    </div>

  );
}

export default Home;
