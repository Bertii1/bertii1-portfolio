export interface GHUser {
  login: string
  name: string
  avatar_url: string
  bio: string | null
  public_repos: number
  followers: number
  hireable: boolean | null
  location: string | null
}

export interface GHRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  html_url: string
  updated_at: string
  fork: boolean
  topics: string[]
}
