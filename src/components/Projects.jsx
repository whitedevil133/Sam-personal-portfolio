import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: "Alpine Vista",
            category: "Photography",
            desc: "Capturing the serene beauty of the Swiss Alps at dawn.",
            color: "#4facfe"
        },
        {
            title: "NexGen Dashboard",
            category: "Development",
            desc: "A high-performance SaaS platform built with React and Node.",
            color: "#00f2fe"
        },
        {
            title: "Urban Geometry",
            category: "Photography",
            desc: "Exploring architectural patterns in modern cityscapes.",
            color: "#7000ff"
        },
        {
            title: "CryptoFlow App",
            category: "Development",
            desc: "Secure cryptocurrency management with real-time tracking.",
            color: "#00f2fe"
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="section-header">
                <h5 className="section-tag">Portfolio</h5>
                <h2 className="section-title">Selected <span className="gradient-text">Works</span></h2>
            </div>

            <div className="projects-grid">
                {projects.map((proj, idx) => (
                    <div key={idx} className="project-card glass-card">
                        <div className="project-image" style={{ background: proj.color }}>
                            <div className="project-overlay">
                                <span className="proj-tag">{proj.category}</span>
                            </div>
                        </div>
                        <div className="project-info">
                            <h3>{proj.title}</h3>
                            <p>{proj.desc}</p>
                            <a href="#" className="view-link">View Project →</a>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-tag { color: var(--accent-primary); text-transform: uppercase; letter-spacing: 4px; margin-bottom: 12px; }
        .section-title { font-size: 48px; }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
        }

        .project-card {
          padding: 0;
          overflow: hidden;
          border-radius: 24px;
        }

        .project-image {
          height: 240px;
          width: 100%;
          position: relative;
          opacity: 0.8;
          transition: var(--transition);
        }

        .project-card:hover .project-image {
          opacity: 1;
          transform: scale(1.05);
        }

        .project-overlay {
          position: absolute;
          top: 20px;
          right: 20px;
        }

        .proj-tag {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          padding: 6px 16px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-info {
          padding: 30px;
        }

        .project-info h3 {
          font-size: 24px;
          margin-bottom: 12px;
        }

        .project-info p {
          color: var(--text-secondary);
          font-size: 15px;
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .view-link {
          color: var(--accent-primary);
          font-weight: 600;
          font-size: 14px;
          transition: var(--transition);
        }

        .view-link:hover {
          letter-spacing: 1px;
        }
      `}</style>
        </section>
    );
};

export default Projects;
