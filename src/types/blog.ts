export interface BlogArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  tags: string[]
  publishedAt: string
  readingTime: number
}
