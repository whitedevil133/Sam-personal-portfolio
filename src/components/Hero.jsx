import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <h5 className="hero-tag">Welcome to my world</h5>
                <h1 className="hero-title">
                    I'm Sam, <br />
                    <span className="gradient-text">Creative Developer</span> <br />
                    & Photographer
                </h1>
                <p className="hero-description">
                    Passionate about technology, development, and capturing life through a lens.
                    I build high-performance web experiences and tell stories through photography.
                </p>
                <div className="hero-btns">
                    <a href="#projects" className="btn-primary">View My Work</a>
                    <a href="#contact" className="btn-secondary">Get In Touch</a>
                </div>
            </div>

            <div className="hero-visual">
                <div className="blob"></div>
            </div>

            <style jsx>{`
        .hero {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 100px;
        }

        .hero-content {
          max-width: 600px;
        }

        .hero-tag {
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 4px;
          margin-bottom: 20px;
          font-size: 14px;
        }

        .hero-title {
          font-size: clamp(40px, 8vw, 72px);
          line-height: 1.1;
          margin-bottom: 24px;
        }

        .hero-description {
          font-size: 18px;
          color: var(--text-secondary);
          margin-bottom: 40px;
          max-width: 500px;
        }

        .hero-btns {
          display: flex;
          gap: 20px;
        }

        .btn-secondary {
          padding: 14px 32px;
          border-radius: 50px;
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          font-weight: 600;
          transition: var(--transition);
        }

        .btn-secondary:hover {
          border-color: var(--accent-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .hero-visual {
          position: relative;
          width: 400px;
          height: 400px;
        }

        .blob {
          width: 100%;
          height: 100%;
          background: var(--accent-gradient);
          border-radius: 40% 60% 60% 40% / 40% 40% 60% 60%;
          filter: blur(80px);
          opacity: 0.2;
          animation: blob-animate 10s infinite alternate;
        }

        @keyframes blob-animate {
          from { border-radius: 40% 60% 60% 40% / 40% 40% 60% 60%; }
          to { border-radius: 60% 40% 40% 60% / 60% 60% 40% 40%; }
        }

        @media (max-width: 992px) {
          .hero {
            flex-direction: column;
            text-align: center;
            justify-content: center;
          }
          .hero-content {
            margin-bottom: 60px;
          }
          .hero-btns {
            justify-content: center;
          }
          .hero-visual {
            width: 300px;
            height: 300px;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
