import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="contact-container glass-card">
                <div className="contact-info">
                    <h5 className="section-tag">Contact Me</h5>
                    <h2 className="section-title">Let's work <br /><span className="gradient-text">together</span></h2>
                    <p>Have a project in mind or just want to say hi? Feel free to reach out!</p>

                    <div className="contact-details">
                        <div className="detail-item">
                            <span>Email</span>
                            <p>sam@example.com</p>
                        </div>
                        <div className="detail-item">
                            <span>Location</span>
                            <p>Global / Remote</p>
                        </div>
                    </div>
                </div>

                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <input type="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <textarea placeholder="Your Message" rows="5" required></textarea>
                    </div>
                    <button type="submit" className="btn-primary">Send Message</button>
                </form>
            </div>

            <style jsx>{`
        .contact {
          padding-bottom: 150px;
        }

        .contact-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .section-tag { color: var(--accent-primary); text-transform: uppercase; letter-spacing: 4px; margin-bottom: 12px; font-size: 14px; }
        .section-title { font-size: 48px; margin-bottom: 24px; line-height: 1.1; }

        .contact-info p {
          color: var(--text-secondary);
          margin-bottom: 40px;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .detail-item span {
          font-size: 12px;
          text-transform: uppercase;
          color: var(--accent-primary);
          letter-spacing: 2px;
          display: block;
          margin-bottom: 4px;
        }

        .detail-item p {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group input, .form-group textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          padding: 16px 20px;
          border-radius: 12px;
          color: #fff;
          font-family: inherit;
          transition: var(--transition);
        }

        .form-group input:focus, .form-group textarea:focus {
          border-color: var(--accent-primary);
          outline: none;
          background: rgba(255, 255, 255, 0.08);
        }

        @media (max-width: 992px) {
          .contact-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
        </section>
    );
};

export default Contact;
