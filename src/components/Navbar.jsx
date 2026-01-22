import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

function Navbar({ isDark, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${isDark ? 'dark' : 'light'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <motion.a
            href="#hero"
            onClick={handleNavClick}
            whileHover={{ scale: 1.05 }}
          >
            VDB
          </motion.a>
        </div>

        {/* Desktop Menu */}
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li>
            <motion.a
              href="#about"
              onClick={handleNavClick}
              whileHover={{ color: 'var(--primary-color)' }}
            >
              About
            </motion.a>
          </li>
          <li>
            <motion.a
              href="#skills"
              onClick={handleNavClick}
              whileHover={{ color: 'var(--primary-color)' }}
            >
              Skills
            </motion.a>
          </li>
          <li>
            <motion.a
              href="#projects"
              onClick={handleNavClick}
              whileHover={{ color: 'var(--primary-color)' }}
            >
              Projects
            </motion.a>
          </li>
          <li>
            <motion.a
              href="#contact"
              onClick={handleNavClick}
              whileHover={{ color: 'var(--primary-color)' }}
            >
              Contact
            </motion.a>
          </li>
        </ul>

        {/* Social Links & Theme Toggle */}
        <div className="nav-actions">
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaLinkedin />
          </motion.a>
          <motion.button
            onClick={toggleTheme}
            className="theme-toggle"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </motion.button>
        </div>

        {/* Hamburger Menu */}
        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
