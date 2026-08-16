import { BUSINESS } from '../constants.js';

const POINTS = [
  {
    title: 'Direct manufacturing relationship',
    body: 'You work directly with the factory on your fragrance, not through a reseller.',
  },
  {
    title: 'Based in Ajman, UAE',
    body: `Located in ${BUSINESS.addressLine}, within reach of the wider UAE fragrance and packaging supply chain.`,
  },
  {
    title: 'Private label & custom projects',
    body: 'Structured to take a fragrance concept through to a finished, brandable product.',
  },
];

export default function WhyChoose() {
  return (
    <section className="section whyChoose">
      <div className="container">
        <div className="section__intro">
          <p className="eyebrow">Why Dar Attar</p>
          <h2>Working with a manufacturer, not a middleman.</h2>
        </div>
        <div className="whyChoose__grid">
          {POINTS.map((p) => (
            <article key={p.title} className="whyChoose__card">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
