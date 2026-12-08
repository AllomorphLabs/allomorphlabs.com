export const GITHUB_URL = 'https://github.com/allomorphlabs'
export const EMAIL = 'shane@allomorphlabs.com'
export const REPO_URL = `${GITHUB_URL}/unsupervised-grounding`
export const PROJECT = '/research/unsupervised-grounding/'
export const PROPOSAL = `${PROJECT}proposal/`
export const LOG = `${PROJECT}log/`
export const ABOUT = '/about/'
export const IDEA_CIRCUITS = '/research/ideas/planted-circuits/'
export const IDEA_LANGUAGE = '/research/ideas/undesigned-language/'
export const LIT_REVIEW = `${PROJECT}literature/`
export const PREREG = `${PROJECT}preregistration/`
export const PROPOSAL_PDF = '/proposals/predicting-the-limits-of-unsupervised-grounding.pdf'
export const PREREG_PDF = '/proposals/predicting-the-limits-of-unsupervised-grounding-preregistration.pdf'
// the registration on the Open Science Framework (8 December 2026)
export const PREREG_OSF = 'https://osf.io/39xfh/'
export const PREREG_DOI = '10.17605/OSF.IO/39XFH'

/** A link to one entry of the research log. */
export const logEntry = (n) => `${LOG}#entry-${n}`

/** Where a relative link inside a research-repo document should point on the site. */
export function docLink(href) {
  if (/^(https?:|mailto:|#)/.test(href)) return href
  const [path, hash = ''] = href.split('#')
  const frag = hash ? `#${hash}` : ''
  const file = path.replace(/^(\.\/|docs\/)/, '')
  if (file === 'proposal.md') return `${PROPOSAL}${frag}`
  if (file === 'alignment-attempts.md') return `${LOG}${frag}`
  if (file === 'literature-review.md') return `${LIT_REVIEW}${frag}`
  if (file === 'preregistration.md') return `${PREREG}${frag}`
  // Relative paths inside docs/ (bare file names, or subfolders such as literature/reports/) stay in docs/.
  const inDocs = !path.startsWith('../') && !path.startsWith('src/') && !path.startsWith('configs/') && !path.startsWith('scripts/')
  return `${REPO_URL}/blob/main/${inDocs ? 'docs/' : ''}${path.replace(/^\.\.\//, '')}${frag}`
}
