import { FaArrowUpRightFromSquare, FaGithub, FaEnvelope } from 'react-icons/fa6'

export const Footer = () => (
  <footer className="site-footer" id="contact">
    <div className="container">
      <div className="footer-main">
        <div>
          <p className="section-kicker" style={{ color: '#d69b83' }}>Get in touch</p>
          <h2 className="footer-title">Have something in mind? Let’s talk.</h2>
          <p className="footer-copy">
            Whether you’re starting something new or improving an existing product,
            send me a note and tell me what you’re working on.
          </p>
        </div>
        <div className="footer-contact">
          <a className="button-primary" href="mailto:apextechnicalconsulting@gmail.com">
            <FaEnvelope /> Send an email
          </a>
          <a className="button-secondary" href="https://github.com/gabrielsgit26" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub <FaArrowUpRightFromSquare size={11} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Gabriel Rios</span>
        <span>Full-stack development · Web · SaaS · Games</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </div>
  </footer>
)
