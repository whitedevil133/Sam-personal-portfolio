import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#" className="logo">SAM<span className="dot">.</span></a>

                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                <a href="#contact" className="nav-cta">Let's Talk</a>
            </div>

            <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 24px 5%;
          transition: var(--transition);
        }

        .navbar.scrolled {
          padding: 16px 5%;
          background: rgba(10, 11, 16, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 24px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .dot {
          color: var(--accent-primary);
        }

        .nav-links {
          display: flex;
          gap: 40px;
        }

        .nav-links a {
          font-size: 15px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .nav-links a:hover {
          color: var(--text-primary);
        }

        .nav-cta {
          padding: 10px 24px;
          border-radius: 50px;
          border: 1px solid var(--accent-primary);
          color: var(--accent-primary);
          font-weight: 600;
          font-size: 14px;
          transition: var(--transition);
        }

        .nav-cta:hover {
          background: var(--accent-primary);
          color: #000;
        }

        @media (max-width: 768px) {
          .nav-links { display: none; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
