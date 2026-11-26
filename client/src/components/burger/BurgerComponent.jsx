import React, { useState } from "react";
import Hamburger from "hamburger-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import './BurgerComponent.css'

const BurgerComponent = ({ color="#f2f2f2" }) => {
  const [isOpen, setOpen] = useState(false);

  const { isAuthenticated } = useAuth();

  const closeMenu = () => {
    setOpen(false); 
  };

  return (
    <>
      <div className="burger-menu-container">
      
      <div className="hamburger-wrapper">
        <Hamburger
          toggled={isOpen} 
          toggle={setOpen} 
          size={24}       
          color={ isOpen ? "var(--text-body)" : color }    
          direction="left"
          duration={0.8}  
        />
      </div>

      <nav className={`menu-panel ${isOpen ? 'visible' : ''}`}>
        <ul>
            {isAuthenticated ? (
                <div className="burger-user-links">
                    <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                    <li><Link to="/catalog" onClick={closeMenu}>Browse Books</Link></li>
                    <li><Link to="/profile" onClick={closeMenu}>My Profile</Link></li>
                    <li><Link to="/logout" onClick={closeMenu}>Logout</Link></li>
                </div>
                

            ) : (
                <div className="burger-guest-links">
                    <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                    <li><Link to="/catalog" onClick={closeMenu}>Browse Books</Link></li>
                    <li><Link to="/login" onClick={closeMenu}>Login</Link></li>
                    <li><Link to="/register" onClick={closeMenu}>Register</Link></li>
                </div>

            )}
        </ul>
      </nav>
    </div>
    </>
  );
};

export default BurgerComponent;