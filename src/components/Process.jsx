const STEPS = [
  { n: '01', title: 'Concept', body: 'You share what you want the fragrance and product to be.' },
  { n: '02', title: 'Fragrance Development', body: 'We develop a formulation based on your brief.' },
  { n: '03', title: 'Sample & Approval', body: 'You review and approve the sample before production.' },
  { n: '04', title: 'Production', body: 'The approved fragrance is produced at the required volume.' },
  { n: '05', title: 'Filling & Packaging', body: 'Bottling and packaging where applicable.' },
  { n: '06', title: 'Quality Check', body: 'The finished product is inspected before handover.' },
  { n: '07', title: 'Delivery', body: 'Your order is ready for collection or dispatch.' },
];

export default function Process() {
  return (
    <section id="process" className="section section--ink process">
      <div className="container">
        <div className="section__intro">
          <p className="eyebrow">How it works</p>
          <h2>From concept to finished bottle.</h2>
        </div>

        <ol className="process__list">
          {STEPS.map((s) => (
            <li key={s.n} className="process__item">
              <span className="process__n">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        {/* <span className="placeholder-note process__note">
          Confirm this sequence matches Dar Attar's actual workflow before publishing.
        </span> */}
      </div>
    </section>
  );
}
