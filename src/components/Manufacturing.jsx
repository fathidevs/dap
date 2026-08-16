const CAPABILITIES = [
  {
    title: 'Fragrance Development',
    body: 'Turning a concept, reference scent or brand brief into a fragrance formulation.',
  },
  {
    title: 'Blending & Production',
    body: 'Formulation and production of the approved fragrance at the required volume.',
  },
  {
    title: 'Bottling',
    body: 'Filling of finished fragrance into bottles ahead of packaging.',
  },
  {
    title: 'Packaging',
    body: 'Bottle, box and presentation preparation where applicable to the order.',
    unconfirmed: true,
  },
  {
    title: 'Quality Control',
    body: 'Inspection of the finished product prior to handover.',
    unconfirmed: true,
  },
];

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="section section--dim manufacturing">
      <div className="container">
        <div className="section__intro">
          <p className="eyebrow">Manufacturing</p>
          <h2>What we produce for you.</h2>
          <p className="section__lead">
            Dar Attar handles fragrance manufacturing end to end. The scope of each project is
            confirmed directly with the client — the capabilities below outline the general
            manufacturing offering.
          </p>
        </div>

        <div className="manufacturing__grid">
          {CAPABILITIES.map((cap, i) => (
            <article key={cap.title} className="manufacturing__card">
              <span className="manufacturing__index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{cap.title}</h3>
              <p>{cap.body}</p>
              {/* {cap.unconfirmed && (
                <span className="placeholder-note">Confirm exact scope/options with client.</span>
              )} */}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
