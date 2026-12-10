const notes = [
  {
    number: '01',
    title: 'I look at the whole product',
    text: 'The interface matters, but so do the data, integrations, and small details behind it.',
  },
  {
    number: '02',
    title: 'I keep the work practical',
    text: 'I prefer a clear plan, useful features, and steady progress over complexity for its own sake.',
  },
  {
    number: '03',
    title: 'I communicate clearly',
    text: 'I like keeping expectations realistic and making sure the next step is always understood.',
  },
  {
    number: '04',
    title: 'I keep learning',
    text: 'I enjoy exploring new tools and applying them when they genuinely improve the result.',
  },
]

export const About = () => (
  <section className="section section--white" id="about">
    <div className="container about-grid">
      <div>
        <p className="section-kicker">A bit about me</p>
        <h2 className="section-heading">Good software starts with understanding the problem.</h2>
      </div>
      <div>
        <p className="about-copy">
          I&apos;m a software developer who enjoys taking an idea and turning it into something people
          can actually use. Over the last four years, I&apos;ve worked across websites, web applications,
          SaaS products and games. I&apos;m comfortable moving between the frontend and backend, and I
          care about keeping the experience straightforward for the people using what I build.
        </p>
        <p className="about-copy" style={{ marginTop: 14 }}>
          I value thoughtful decisions, reliable implementation and open communication. I don&apos;t
          believe every project needs a complicated solution—just the right one for the job.
        </p>
      </div>
    </div>
    <div className="container about-notes" style={{ marginTop: 48 }}>
      {notes.map((note) => (
        <article className="about-note" key={note.number}>
          <span className="about-note-number">{note.number}</span>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
        </article>
      ))}
    </div>
  </section>
)
