import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiPrisma,
  SiGithub,
  SiVercel,
  SiOpenai,
} from 'react-icons/si'
import { FaCode, FaEnvelope, FaGamepad } from 'react-icons/fa6'
import type { IconType } from 'react-icons'

type Skill = {
  label: string
  icon: IconType
  color: string
}

const groups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Frontend',
    skills: [
      { label: 'React', icon: SiReact, color: '#149eca' },
      { label: 'Next.js', icon: SiNextdotjs, color: '#202522' },
      { label: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { label: 'JavaScript', icon: SiJavascript, color: '#c7a72a' },
      { label: 'HTML5', icon: SiHtml5, color: '#e45d32' },
      { label: 'CSS3', icon: SiCss3, color: '#286fc4' },
    ],
  },
  {
    title: 'Backend & data',
    skills: [
      { label: 'Node.js', icon: SiNodedotjs, color: '#568b4c' },
      { label: 'Python', icon: SiPython, color: '#3572a5' },
      { label: 'PostgreSQL', icon: SiPostgresql, color: '#41698c' },
      { label: 'Prisma', icon: SiPrisma, color: '#334155' },
      { label: 'REST APIs', icon: FaCode, color: '#69756d' },
      { label: 'Email protocols', icon: FaEnvelope, color: '#b85f43' },
    ],
  },
  {
    title: 'Tools & areas',
    skills: [
      { label: 'GitHub', icon: SiGithub, color: '#24292f' },
      { label: 'Vercel', icon: SiVercel, color: '#202522' },
      { label: 'AI integrations', icon: SiOpenai, color: '#4b7562' },
      { label: 'Game development', icon: FaGamepad, color: '#7c5aa6' },
    ],
  },
]

export const Skills = () => (
  <section className="section" id="skills">
    <div className="container skills-layout">
      <div>
        <p className="section-kicker">Tools of the trade</p>
        <h2 className="section-heading">The tools I use to bring ideas to life.</h2>
        <p className="section-intro">
          I choose the stack around the needs of the project. These are some of the languages,
          frameworks and tools I&apos;ve worked with.
        </p>
      </div>

      <div className="skills-groups">
        {groups.map((group) => (
          <article className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.skills.map((skill) => {
                const SkillIcon = skill.icon
                return (
                  <span className="skill-item" key={skill.label}>
                    <SkillIcon style={{ color: skill.color }} aria-hidden="true" />
                    {skill.label}
                  </span>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)
