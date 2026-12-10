import { useEffect, useMemo, useState } from 'react'
import { FaArrowUpRightFromSquare, FaArrowRight, FaXmark } from 'react-icons/fa6'

type Category = 'Web' | 'SaaS' | 'Games'
type Filter = 'All' | Category

type Project = {
  id: string
  title: string
  category: Category
  image: string
  description: string
  details: string
  tags: string[]
  highlights: string[]
  url?: string
  urlLabel?: string
  status?: string
}

const projects: Project[] = [
  {
    id: 'naijabet',
    title: 'NaijaBet',
    category: 'Web',
    image: '/assets/portfolio/wide_promotional_banner_style_image_glossy_green.png',
    description: 'A sportsbook and casino platform with live sports markets, betting categories and casino content.',
    details: 'NaijaBet brings sports betting and casino content together in one place. The platform presents a wide range of sports and markets, with an interface designed to work across desktop and mobile.',
    tags: ['Sportsbook', 'Casino', 'Responsive platform'],
    highlights: ['Sports and event browsing', 'Live market presentation', 'Mobile-friendly layouts'],
    url: 'https://naijabet.com/',
    urlLabel: 'Visit NaijaBet',
  },
  {
    id: 'growthsquad',
    title: 'GrowthSquad AI',
    category: 'Web',
    image: '/assets/portfolio/growthsquad-ai-responsive-1600x1200.png',
    description: 'A business growth website introducing sales tools and services for contractors.',
    details: 'GrowthSquad AI presents a platform focused on helping contractors organize and grow their sales activity. The site combines product messaging, service information and a clear path for visitors to learn more.',
    tags: ['Business website', 'Product presentation', 'Responsive design'],
    highlights: ['Clear service and product messaging', 'Responsive desktop and mobile layout', 'Consistent brand presentation'],
    url: 'https://growthsquadai.com/',
    urlLabel: 'Visit GrowthSquad AI',
  },
  {
    id: 'harpoon-arena',
    title: 'Harpoon Arena',
    category: 'Games',
    image: '/assets/portfolio/Harpoon Arena_ Epic Tank Battle.png',
    description: 'A browser-based multiplayer arena game with short competitive rounds and room-based play.',
    details: 'Harpoon Arena is a browser game built for quick matches with friends. Players can create a room, share a room code, or practise solo against bots. It runs in the browser, so there is no download required.',
    tags: ['Browser game', 'Multiplayer', 'Game mechanics'],
    highlights: ['Private rooms with shareable codes', 'Solo practice against bots', 'Desktop and mobile controls'],
    url: 'https://game.harpooninnovation.com/',
    urlLabel: 'Play Harpoon Arena',
  },
  {
    id: 'poker',
    title: 'Texas Hold’em Poker',
    category: 'Games',
    image: '/assets/portfolio/Texas Hold’em Poker Showdown.png',
    description: 'A Texas Hold’em poker experience designed as a Telegram Mini App.',
    details: 'This project explores bringing a familiar poker table experience into Telegram. The interface includes player positions, chip stacks, community cards and the core actions players expect during a hand.',
    tags: ['Telegram Mini App', 'Poker', 'Mobile experience'],
    highlights: ['Texas Hold’em table layout', 'Player profiles and chip balances', 'Fold, Check, Call and Raise actions'],
    status: 'Showcase',
  },
  {
    id: 'jewelry',
    title: 'Jewelry Website',
    category: 'Web',
    image: '/assets/portfolio/Luxury Jewelry Website Showcase.png',
    description: 'A responsive jewelry storefront concept with a clean, premium product presentation.',
    details: 'This website showcase focuses on refined typography, product imagery and a layout that feels consistent across desktop, tablet and mobile screens.',
    tags: ['Website design', 'E-commerce', 'Responsive UI'],
    highlights: ['Product-led page layout', 'Consistent multi-device presentation', 'Clear navigation and calls to action'],
    status: 'Showcase',
  },
  {
    id: 'cold-outreach',
    title: 'Cold Outreach Manager',
    category: 'SaaS',
    image: '/assets/portfolio/cold-outreach-dashboard-responsive-1600x1200.png',
    description: 'A campaign workspace for organizing contacts, email sequences, mailboxes and outreach activity.',
    details: 'I’m building this as a practical workspace for managing outbound campaigns. The current product direction covers contact imports, reusable templates, follow-up sequences, sender mailboxes, scheduling and campaign reporting.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    highlights: ['Campaign overview and progress tracking', 'Contact and recipient management', 'Email templates and follow-up sequences'],
    status: 'In development',
  },
]

const filters: Filter[] = ['All', 'Web', 'SaaS', 'Games']

// Resolve public assets through Vite's base path and refresh stale browser caches.
const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}?v=20261210`

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const visibleProjects = useMemo(
    () => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  return (
    <section className="section section--white" id="projects">
      <div className="container">
        <div className="projects-header">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 className="section-heading">A few projects I’ve worked on.</h2>
            <p className="section-intro">
              A mix of live products, development work and concepts. Open a project to see a little more.
            </p>
          </div>
          <div className="project-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                type="button"
                className={activeFilter === filter ? 'filter-button is-active' : 'filter-button'}
                aria-pressed={activeFilter === filter}
                key={filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter === 'All' ? 'All work' : filter}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <div className="project-image-wrap">
                <img
                  className="project-image"
                  src={assetUrl(project.image)}
                  alt={`${project.title} project preview`}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={(event) => {
                    const image = event.currentTarget
                    if (image.dataset.fallbackAttempted === 'true') return
                    image.dataset.fallbackAttempted = 'true'
                    image.src = assetUrl(project.image.replace(/\.webp$/i, '.svg'))
                  }}
                />
              </div>
              <div className="project-card-body">
                <p className="project-category">{project.category}{project.status ? ` · ${project.status}` : ''}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
                </div>
                <div className="project-actions">
                  <button className="details-button" type="button" onClick={() => setSelectedProject(project)}>
                    More details <FaArrowRight />
                  </button>
                  {project.url ? (
                    <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                      Visit <FaArrowUpRightFromSquare />
                    </a>
                  ) : (
                    <span className="text-link" aria-label="No public link available">Preview</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null)
        }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
            <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}>
              <FaXmark />
            </button>
            <img
              className="project-modal-image"
              src={assetUrl(selectedProject.image)}
              alt={`${selectedProject.title} project preview`}
              onError={(event) => {
                const image = event.currentTarget
                if (image.dataset.fallbackAttempted === 'true') return
                image.dataset.fallbackAttempted = 'true'
                image.src = assetUrl(selectedProject.image.replace(/\.webp$/i, '.svg'))
              }}
            />
            <p className="project-category">{selectedProject.category}{selectedProject.status ? ` · ${selectedProject.status}` : ''}</p>
            <h3 id="project-dialog-title">{selectedProject.title}</h3>
            <p>{selectedProject.details}</p>
            <h4>What’s included</h4>
            <ul className="modal-list">
              {selectedProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            <div className="project-tags">
              {selectedProject.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
            </div>
            {selectedProject.url && (
              <div style={{ marginTop: 22 }}>
                <a className="button-primary" href={selectedProject.url} target="_blank" rel="noreferrer">
                  {selectedProject.urlLabel ?? 'Visit project'} <FaArrowUpRightFromSquare size={11} />
                </a>
              </div>
            )}
          </section>
        </div>
      )}
    </section>
  )
}
