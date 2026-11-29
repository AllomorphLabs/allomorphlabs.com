import { Eyebrow } from '../components/shared.jsx'
import { LOG, PROJECT, PROPOSAL } from '../site/links.js'

// GitHub Pages serves 404.html for any path it can't find.
export default function NotFound() {
  return (
    <section className="hero hero--page">
      <div className="container">
        <div className="section-head section-head--wide">
          <Eyebrow tone="amber">404</Eyebrow>
          <h1 className="hero__title hero__title--page">This page doesn’t exist</h1>
          <p className="hero__lede">
            The link may be mistyped, or the page may have moved. These are the places most people are looking for:
          </p>
          <div className="button-row">
            <a className="btn btn--small" href={PROJECT}>Project 01</a>
            <a className="btn btn--ghost btn--small" href={LOG}>Research log</a>
            <a className="btn btn--ghost btn--small" href={PROPOSAL}>Proposal</a>
            <a className="btn btn--ghost btn--small" href="/">Home</a>
          </div>
        </div>
      </div>
    </section>
  )
}
