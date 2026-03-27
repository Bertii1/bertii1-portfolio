import type { GHUser, GHRepo } from './types'

const BASE = 'https://api.github.com'
const USERNAME = 'Bertii1'

export async function getUser(): Promise<GHUser> {
  const res = await fetch(`${BASE}/users/${USERNAME}`, {
    next: { revalidate: 3600 },
    headers: { Accept: 'application/vnd.github.v3+json' },
  })
  if (!res.ok) throw new Error('Failed to fetch GitHub user')
  return res.json()
}

export async function getRepos(): Promise<GHRepo[]> {
  const res = await fetch(
    `${BASE}/users/${USERNAME}/repos?per_page=100&sort=updated`,
    {
      next: { revalidate: 3600 },
      headers: { Accept: 'application/vnd.github.v3+json' },
    }
  )
  if (!res.ok) throw new Error('Failed to fetch GitHub repos')
  const repos: GHRepo[] = await res.json()
  return repos.filter(r => !r.fork)
}
