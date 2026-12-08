import { Eyebrow } from '../components/shared.jsx'
import { EMAIL, LOG, PREREG_DOI, PREREG_OSF, PREREG_PDF, PROJECT, REPO_URL } from '../site/links.js'

// The pre-registration's home: where it is registered, and what it fixes and why. The registered
// document itself is the PDF and the OSF registration; this page summarises it.
const FIXES = [
  {
    title: 'The worlds and their symmetries',
    body: 'Each world’s exact symmetries and near-symmetries, computed in advance, with each near-symmetry’s violation rate and symmetry cost, and a check that every symmetry survives both the language and the video renderer.',
  },
  {
    title: 'The predictions',
    body: 'Which entities each method should confuse and which it shouldn’t, how strongly each near-symmetry should be confused, and, for every symmetry-breaking intervention, how strongly it breaks its symmetry and what should change.',
  },
  {
    title: 'The tests and thresholds',
    body: 'The statistical test behind each hypothesis, its minimum effect size and its equivalence bounds, so that a result can’t be reinterpreted after the fact. For example, an exact symmetry’s swap rate is tested for equivalence to 50%, rather than for failing to differ from it.',
  },
  {
    title: 'The sample sizes',
    body: '392 independent pairs in all, 10 to 15 per condition, fixed in advance. The exact-symmetry test needs more: 132 pairs on state vectors, for 80% power with exact binomial tests across the world’s three exact symmetries. Every registered pair is run and reported; none is stopped early or added on the basis of results.',
  },
  {
    title: 'The frozen method',
    body: 'The alignment method and every setting, tuned only on the pilot world and worlds derived from it, checked on a separate calibration world, then frozen. The main conditions use new worlds.',
  },
  {
    title: 'What gets reported',
    body: 'Everything: full confusion matrices, every control, both observation formats, and null results.',
  },
]

export default function Prereg() {
  return (
    <>
      <section className="hero hero--page">
        <div className="container">
          <div className="section-head section-head--wide">
            <div className="tag-row">
              <Eyebrow tone="amber">Project 01 · Pre-registration</Eyebrow>
              <span className="pill">Registered · 8 December 2026</span>
            </div>
            <h1 className="hero__title hero__title--page">Predictions, written down before the experiment runs</h1>
            <p className="hero__lede">
              The project’s main claim is that we can say in advance which mistakes an AI must make. That only means
              something if the predictions are fixed and public before the main experiments run. They are: registered
              on the Open Science Framework before any data from the main experiments existed.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--doc">
        <div className="container">
          <div className="prereg">
            <div className="callout">
              <Eyebrow>Status</Eyebrow>
              <p>
                Registered on 8 December 2026 on the Open Science Framework, public from the start:{' '}
                <a href={PREREG_OSF}>osf.io/39xfh</a> (DOI {PREREG_DOI}). The method it uses is frozen in the code,
                tagged <code>prereg-v1</code> in the <a href={REPO_URL}>repository</a>, and it passed checks on newly
                generated data before registration. The main experiments run next; the work leading up to it is in
                the <a href={LOG}>research log</a>.
              </p>
              <p>
                <a className="btn btn--small" href={PREREG_PDF}>Read the pre-registration (PDF)</a>{' '}
                <a className="btn btn--ghost btn--small" href={PREREG_OSF}>The registration on OSF</a>
              </p>
            </div>
            <div className="prose">
              <h2>Why pre-register</h2>
              <p>
                With enough freedom after the fact, almost any pattern of errors can be made to look predicted: pick
                the measure that fits, drop the condition that doesn’t, move the threshold. Writing the predictions,
                tests and thresholds down first, and publishing them, removes that freedom. A failed prediction then
                counts as a failure. We follow the model of the NeurIPS pre-registration trials of 2020 and 2021.
              </p>
              <h2>What it fixes</h2>
            </div>
            <ol className="prereg-list">
              {FIXES.map((x) => (
                <li key={x.title}>
                  <h3 className="h3">{x.title}</h3>
                  <p>{x.body}</p>
                </li>
              ))}
            </ol>
            <div className="prose">
              <h2>What it won’t cover</h2>
              <p>
                The pilot and the method’s development, including everything on the{' '}
                <a href={PROJECT}>project page</a> so far, come before the pre-registration and aren’t evidence for its
                predictions. They are reported in full anyway, failures included.
              </p>
            </div>
            <p className="small muted">
              Questions about the design are welcome: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
