import { getUser, getRepos } from '@/lib/github'

const mockUser = {
  login: 'Bertii1',
  name: 'Filippo Berti',
  avatar_url: 'https://avatars.githubusercontent.com/u/182600891?v=4',
  bio: null,
  public_repos: 22,
  followers: 12,
  hireable: true,
  location: 'collepepe',
}

const mockRepos = [
  { id: 1, name: 'Classeviva-Wrapper-API', description: null, language: 'JavaScript',
    stargazers_count: 1, html_url: 'https://github.com/Bertii1/Classeviva-Wrapper-API',
    updated_at: '2026-02-20T00:00:00Z', fork: false, topics: [] },
  { id: 2, name: 'forked-repo', description: null, language: 'Python',
    stargazers_count: 0, html_url: 'https://github.com/Bertii1/forked-repo',
    updated_at: '2026-01-01T00:00:00Z', fork: true, topics: [] },
]

beforeEach(() => {
  global.fetch = jest.fn()
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('getUser', () => {
  it('fetches and returns GitHub user', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser,
    })

    const user = await getUser()

    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/users/Bertii1',
      expect.objectContaining({ next: { revalidate: 3600 } })
    )
    expect(user.login).toBe('Bertii1')
    expect(user.public_repos).toBe(22)
  })

  it('throws on non-ok response', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false })
    await expect(getUser()).rejects.toThrow('Failed to fetch GitHub user')
  })
})

describe('getRepos', () => {
  it('fetches repos and filters out forks', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRepos,
    })

    const repos = await getRepos()

    expect(repos).toHaveLength(1)
    expect(repos[0].name).toBe('Classeviva-Wrapper-API')
    expect(repos.every(r => !r.fork)).toBe(true)
  })

  it('throws on non-ok response', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false })
    await expect(getRepos()).rejects.toThrow('Failed to fetch GitHub repos')
  })
})
