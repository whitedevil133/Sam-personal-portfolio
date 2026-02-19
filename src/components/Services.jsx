import React from 'react';

const Services = () => {
    const services = [
        {
            title: "Custom Web Development",
            desc: "Building scalable, high-performance web applications using modern stacks like React, Node, and more.",
            icon: "⚡"
        },
        {
            title: "Computer/Mobile Architecture",
            desc: "Specialized diagnostics and optimization for complex hardware systems, from PC architecture to mobile tech.",
            icon: "⚙️"
        },
        {
            title: "Visual Content Creation",
            desc: "Professional photography and color grading tailored for brands and personal portfolios.",
            icon: "📸"
        }
    ];

    return (
        <section id="services" className="services">
            <div className="section-header">
                <h5 className="section-tag">Services</h5>
                <h2 className="section-title">What I <span className="gradient-text">Offer</span></h2>
            </div>

            <div className="services-grid">
                {services.map((service, idx) => (
                    <div key={idx} className="glass-card service-card">
                        <div className="service-icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.desc}</p>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-tag { color: var(--accent-primary); text-transform: uppercase; letter-spacing: 4px; margin-bottom: 12px; }
        .section-title { font-size: 48px; }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }

        .service-card {
          text-align: left;
        }

        .service-icon {
          font-size: 40px;
          margin-bottom: 24px;
          display: inline-block;
          background: rgba(255, 255, 255, 0.05);
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          border: 1px solid var(--glass-border);
        }

        .service-card h3 {
          font-size: 24px;
          margin-bottom: 16px;
        }

        .service-card p {
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
        </section>
    );
};

export default Services;
