import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} SAM. All rights reserved.</p>
        <div className="social-links">
          <a href="https://github.com/whitedevil133" target="_blank" rel="noopener noreferrer">Github</a>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: 60px 0;
          border-top: 1px solid var(--glass-border);
          text-align: center;
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer p {
          color: var(--text-secondary);
          font-size: 14px;
        }

        .social-links {
          display: flex;
          gap: 30px;
        }

        .social-links a {
          color: var(--text-secondary);
          font-size: 14px;
          transition: var(--transition);
        }

        .social-links a:hover {
          color: var(--accent-primary);
        }

        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            gap: 20px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
