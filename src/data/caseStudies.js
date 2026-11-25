import portfolioData from './portfolioData.js'
import projects from './projects.js'

const caseStudies = Object.fromEntries(portfolioData.map((project) => [project.slug, project]))

export { projects, portfolioData }
export default caseStudies
