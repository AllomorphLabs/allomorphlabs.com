import proposal from '../content/proposal.md?raw'
import DocPage from '../site/DocPage.jsx'
import { LOG, PROJECT, PROPOSAL_PDF } from '../site/links.js'
import { render } from '../site/Markdown.jsx'

// The title and the author, affiliation and date ("**Shane Armstrong**, Allomorph Labs", then
// "Research proposal · 8 December 2026") are shown in the page header instead.
const HEAD = /^\*\*(.+?)\*\*, (.+)\n+Research proposal · (.+)\n+/m
const head = proposal.match(HEAD)
const body = proposal.replace(/^# .+\n+/, '').replace(HEAD, '')
const { html, toc } = render(body)
const byline = head ? `${head[1]} · ${head[2]} · ${head[3]}` : ''

export default function Proposal() {
  return (
    <DocPage
      eyebrow="Project 01 · Proposal"
      title="Predicting the Limits of Unsupervised Grounding"
      intro={<p className="mono small muted">{byline}</p>}
      actions={
        <>
          <a className="btn btn--small" href={PROPOSAL_PDF}>Download (PDF)</a>
          <a className="btn btn--ghost btn--small" href={PROJECT}>Project overview</a>
          <a className="btn btn--ghost btn--small" href={LOG}>Research log</a>
        </>
      }
      toc={toc}
      html={html}
    />
  )
}
