import review from '../content/literature-review.md?raw'
import DocPage from '../site/DocPage.jsx'
import { LOG, PROJECT, PROPOSAL } from '../site/links.js'
import { render } from '../site/Markdown.jsx'

// The phase 2 literature and novelty check, from the research repo (npm run sync). Its title is
// shown in the page header instead.
const { html, toc } = render(review.replace(/^# .+\n+/, ''))

export default function Literature() {
  return (
    <DocPage
      eyebrow="Project 01 · Phase 2"
      title="Literature and novelty check"
      intro={<p>Is the design new, and what should change because of what others have done? Each source is rated for how far it threatens the project’s claim to novelty.</p>}
      actions={
        <>
          <a className="btn btn--small" href={PROPOSAL}>Proposal</a>
          <a className="btn btn--ghost btn--small" href={PROJECT}>Project overview</a>
          <a className="btn btn--ghost btn--small" href={LOG}>Research log</a>
        </>
      }
      toc={toc}
      html={html}
    />
  )
}
