const steps = [
  {
    number: '01',
    title: 'Talk through the idea',
    text: 'We start with the goal, who the product is for, and what needs to be done.',
  },
  {
    number: '02',
    title: 'Plan and build',
    text: 'I break the work into clear steps and build the parts that matter first.',
  },
  {
    number: '03',
    title: 'Review and improve',
    text: 'We test the result, refine the details and make sure it is ready for the next step.',
  },
]

export const DevelopmentProcess = () => (
  <section className="section" id="process">
    <div className="container">
      <p className="section-kicker">Working together</p>
      <h2 className="section-heading">A straightforward way to get good work done.</h2>
      <div className="process-grid">
        {steps.map((step) => (
          <article className="process-item" key={step.number}>
            <span className="process-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)
