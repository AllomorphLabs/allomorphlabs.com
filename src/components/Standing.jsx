import { Eyebrow } from './shared.jsx'
import results from '../data/results.json'
import { logEntry } from '../site/links.js'
import { mean, pct } from '../site/format.js'

// "Where we stand": every result so far next to its controls, and what the controls are.
// State-vector figures come from results.json (research log, entries 53-55); grid figures are
// from entries 111-114. A cell with no figure says plainly what state that run is in.
const avg = (k) => mean(results.map((r) => r[k]))

const ROWS = [
  {
    what: 'State vectors',
    detail: 'Pilot, 3 pairs, mean of full searches',
    entry: 53,
    method: pct(avg('method')),
    counts: pct(avg('counts')),
    baseline: pct(avg('baseline')),
  },
  {
    what: 'Grid video, pair 1',
    detail: 'Development pair, given the true reading',
    entry: 111,
    method: '86.0%',
    counts: null,
    baseline: null,
  },
  {
    what: 'Grid video, pair 2',
    detail: 'Development pair, given the true reading',
    entry: 111,
    method: '83.2%',
    counts: null,
    baseline: null,
  },
  {
    what: 'Grid video, pair 3',
    detail: 'Fresh pair, frozen full search',
    entry: 114,
    method: '80.5%',
    counts: '74.7%',
    baseline: '0.2%',
  },
  {
    what: 'Grid video, pair 4',
    detail: 'Fresh pair, frozen full search',
    entry: 113,
    method: '77.4%',
    counts: '72.1%',
    baseline: '0.03%',
  },
]

function Cell({ v, label, strong }) {
  if (v == null)
    return (
      <td className="standing__na" data-label={label}>
        not applicable
      </td>
    )
  if (/^\d/.test(v))
    return (
      <td className={strong ? 'standing__num standing__num--strong' : 'standing__num'} data-label={label}>
        {v}
      </td>
    )
  const tone = v === 'Running' ? 'warn' : 'muted'
  return (
    <td data-label={label}>
      <span className={`status status--${tone}`}>{v}</span>
    </td>
  )
}

function Pipeline({ name, lang, frames, note, swapped }) {
  return (
    <li className="pipe">
      <div className="pipe__name">{name}</div>
      <div className="pipe__flow">
        <span className={`pipe__part pipe__part--lang${swapped.lang ? ' pipe__part--swapped' : ''}`}>{lang}</span>
        <span className={`pipe__part pipe__part--obs${swapped.frames ? ' pipe__part--swapped' : ''}`}>{frames}</span>
        <span className="pipe__arrow" aria-hidden="true">→</span>
        <span className="pipe__part pipe__part--same">The same search and scoring</span>
      </div>
      <p className="pipe__note">{note}</p>
    </li>
  )
}

export default function Standing() {
  return (
    <section id="standing" className="section section--ruled">
      <div className="container stack-48">
        <div className="section-head section-head--wide">
          <Eyebrow tone="ice">Where we stand</Eyebrow>
          <h2 className="h2 h2--lg">Every result so far, next to the controls it must beat.</h2>
          <p className="lede">
            Each figure is the share of held-out sentences whose whole decoded frame is exactly right, allowing for
            the twins’ swap, which nothing in either stream can settle. A result only counts once its controls have
            run. On grid video they are all in: with no trained models the same search decodes almost nothing,
            and a table of counted changes in place of the trained world model costs 5 to 6 points.
          </p>
        </div>
        <div className="table-wrap">
          <table className="standing">
            <thead>
              <tr>
                <th scope="col">Condition</th>
                <th scope="col">The method</th>
                <th scope="col">Lookup table for the world model</th>
                <th scope="col">No neural model (co-occurrence)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.what}>
                  <th scope="row">
                    <a href={logEntry(r.entry)}>{r.what}</a>
                    <span className="standing__detail">{r.detail}</span>
                  </th>
                  <Cell v={r.method} label="The method" strong />
                  <Cell v={r.counts} label="Lookup table" />
                  <Cell v={r.baseline} label="No neural model" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted standing__foot">
          Controls apply to full searches only. The development-pair figures are given the true reading, so they
          measure decoding rather than whether the search finds that reading. Results differ a lot between pairs, so
          each fresh pair is one sample; the main experiment uses 10 to 132 per condition, set by a power analysis.
        </p>

        <div className="two-col">
          <div className="prose">
            <h3 className="h3">What the controls are for</h3>
            <p>
              A high score could come from the method itself rather than from what the two models learned. Each control
              runs exactly the same search and scoring, with one part swapped out, to measure what that part adds.
            </p>
            <p>
              <strong className="ink">Lookup table.</strong> The trained world model is replaced by a table of the
              changes seen in the frame stream, counted. The gap between the two shows what a learned model of the
              world adds over memorising.
            </p>
            <p>
              <strong className="ink">No neural model.</strong> The language model goes too, so raw words are matched
              against raw frame counts. This is the co-occurrence baseline the pilot’s gate was set against. On state
              vectors it got under 1% right, against about 60% for the method.
            </p>
          </div>
          <ol className="pipes" aria-label="The method and its two controls">
            <Pipeline
              name="The method"
              lang="Language model"
              frames="Trained world model"
              swapped={{}}
              note="Both trained models, each on its own stream."
            />
            <Pipeline
              name="Lookup-table control"
              lang="Language model"
              frames="Counted changes"
              swapped={{ frames: true }}
              note="The world model becomes a table of changes seen in the frames."
            />
            <Pipeline
              name="No-neural-model control"
              lang="Raw words"
              frames="Counted changes"
              swapped={{ lang: true, frames: true }}
              note="No trained model at all: word statistics against frame statistics."
            />
          </ol>
        </div>
      </div>
    </section>
  )
}

// Fit variants: each candidate reading is fitted four ways, and the method's own score on
// episodes held back for selection picks one, with no truth used (entries 109-111). The scores
// are finalist 1's on fresh grid pair 4 (entry 113).
const VARIANTS = [
  { name: 'Plain', what: 'the base fit', score: 53.78 },
  { name: 'Agent edits', what: 'weighs each twin’s single changes exactly', score: 55.04 },
  { name: 'Exact objects', what: 'trains on the objects’ exact histories', score: 54.37 },
  { name: 'Both', what: 'agent edits and exact objects', score: 55.11 },
]

export function FitChoice() {
  const best = Math.max(...VARIANTS.map((v) => v.score))
  return (
    <figure className="fitchoice">
      <header className="fitchoice__head">
        <Eyebrow tone="amber">Four fits, one choice</Eyebrow>
        <p className="fitchoice__lede">
          Settings that suit one pair can hurt another, depending on where a fit happens to settle. So every candidate
          reading is fitted four ways, and the method keeps the fit that best explains sentences it held back. The true
          answer is never consulted.
        </p>
      </header>
      <div className="fitchoice__flow">
        <div className="fitchoice__start">One candidate reading of the words</div>
        <span className="fitchoice__arrow" aria-hidden="true">→</span>
        <ol className="fitchoice__variants">
          {VARIANTS.map((v) => (
            <li key={v.name} className={v.score === best ? 'fitchoice__v fitchoice__v--kept' : 'fitchoice__v'}>
              <span className="fitchoice__v-name">{v.name}</span>
              <span className="fitchoice__v-what">{v.what}</span>
              <span className="fitchoice__v-score mono">{v.score.toFixed(2)}</span>
              {v.score === best && <span className="fitchoice__kept">kept</span>}
            </li>
          ))}
        </ol>
        <span className="fitchoice__arrow" aria-hidden="true">→</span>
        <div className="fitchoice__end">
          The kept fit then competes with the other candidate readings’ kept fits, on the same score. The two
          leaders are fitted again from a second random start, and each keeps the better fit
        </div>
      </div>
      <figcaption className="fig__caption">
        Real scores: one candidate reading on fresh grid pair 4. The score is how well the fit explains the
        held-back sentences, averaged over two runs; higher is better. This candidate turned out to be the true
        reading, and its kept fit beat the other five candidates’, so the search chose it: 77.4% of sentences
        exactly right (research log, <a href={logEntry(113)}>entry 113</a>). The second start for the two
        leaders was added after this run (entry 117).
      </figcaption>
    </figure>
  )
}
