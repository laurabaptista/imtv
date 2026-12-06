import { useState } from "react";
import type { FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

function Navbar() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim())
      navigate(`/search?query=${encodeURIComponent(text.trim())}`);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container">
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            IMTV
          </Link>
        </div>

        <div className="navbar-links">
          <NavLink to="/movies">
            <Button variant="color2">Movies</Button>
          </NavLink>
          <NavLink to="/tv">
            <Button variant="color2">TV Shows</Button>
          </NavLink>
          <NavLink to="/favorites">
            <Button variant="color2">Favorites</Button>
          </NavLink>
        </div>

        <div className="navbar-right">
          <form className="navbar-search" onSubmit={handleSubmit}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              aria-label="Search"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </form>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
