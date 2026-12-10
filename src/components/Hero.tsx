import { FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6'

export const Hero = () => (
  <section className="hero" id="home">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="hero-eyebrow">Full-stack developer · Web · SaaS · Games</p>
        <h1 className="hero-title">
          I build digital products that <em>work well.</em>
        </h1>
        <p className="hero-description">
          I&apos;m Gabriel, a full-stack developer with 4+ years of experience.
          I work on websites, web apps, SaaS tools and interactive games,
          with care for the details that make a product useful.
        </p>

        <div className="hero-actions">
          <a className="button-primary" href="#projects">
            See selected work <FaArrowRight size={13} />
          </a>
          <a className="button-secondary" href="mailto:apextechnicalconsulting@gmail.com">
            Contact me <FaArrowUpRightFromSquare size={11} />
          </a>
        </div>

        <div className="hero-meta">
          <span>Frontend and backend</span>
          <span className="hero-meta-dot" />
          <span>Product-focused development</span>
        </div>

        <div className="stats-row" aria-label="Portfolio summary">
          <div>
            <span className="stat-value">4+ years</span>
            <span className="stat-label">Experience</span>
          </div>
          <div>
            <span className="stat-value">6 projects</span>
            <span className="stat-label">Selected work</span>
          </div>
          <div>
            <span className="stat-value">End to end</span>
            <span className="stat-label">From idea to build</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src="/assets/portfolio/portfolio-banner.webp"
          alt="Gabriel Rios portfolio banner featuring web, game, Python and AI development"
          fetchPriority="high"
        />
        <div className="hero-visual-caption">
          <span>A few things I&apos;ve been working on</span>
          <span>Websites · Software · Games</span>
        </div>
      </div>
    </div>
  </section>
)
