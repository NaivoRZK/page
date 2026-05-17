export interface Project {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  featured: boolean
  date: string
}
