import React from 'react';

const Skills = () => {
    const categories = [
        {
            title: "Development",
            skills: ["React", "JavaScript (ES6+)", "HTML5 / CSS3", "Node.js", "REST APIs", "Modern UI/UX"]
        },
        {
            title: "Photography",
            skills: ["Landscape", "Portrait", "Color Grading", "Adobe Lightroom", "Post Processing", "Visual Storytelling"]
        },
        {
            title: "Architecture",
            skills: ["Computer Systems", "Mobile Hardware", "Circuit Diagnostics", "Network Design", "Hardware Optimization"]
        }
    ];

    return (
        <section id="skills" className="skills">
            <div className="section-header">
                <h5 className="section-tag">Expertise</h5>
                <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
            </div>

            <div className="skills-grid">
                {categories.map((cat, idx) => (
                    <div key={idx} className="glass-card skill-category">
                        <h3>{cat.title}</h3>
                        <ul className="skill-list">
                            {cat.skills.map((skill, sIdx) => (
                                <li key={sIdx}>
                                    <span className="skill-dot"></span>
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-tag {
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 4px;
          margin-bottom: 12px;
        }

        .section-title {
          font-size: 48px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .skill-category h3 {
          font-size: 24px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 12px;
        }

        .skill-list li {
          margin-bottom: 12px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 12px;
          transition: var(--transition);
        }

        .skill-list li:hover {
          color: var(--text-primary);
          transform: translateX(5px);
        }

        .skill-dot {
          width: 8px;
          height: 8px;
          background: var(--accent-primary);
          border-radius: 50%;
          box-shadow: var(--accent-glow);
        }
      `}</style>
        </section>
    );
};

export default Skills;
