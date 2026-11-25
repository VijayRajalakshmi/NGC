import teamData from './teamData.js'

const team = teamData.map((member) => ({
  id: member.id,
  name: member.name,
  role: member.role,
  shortBio: member.bio,
  bio: member.bio,
  focus: member.focus,
  skills: member.focus ? member.focus.split(',').map((s) => s.trim()) : [],
  image: '',
}))

export { teamData }
export default team
