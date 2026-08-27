import { useEffect, useState } from 'react'
import { excludedRepoNames } from '../data/repoOverrides'

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  topics: string[]
  updated_at: string
}

const GITHUB_USER = 'kevin99872'

type Status = 'loading' | 'success' | 'error'

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
          { headers: { Accept: 'application/vnd.github+json' } },
        )
        if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
        const data: GithubRepo[] = await res.json()
        if (cancelled) return
        const filtered = data
          .filter((r) => !r.fork && !excludedRepoNames.includes(r.name))
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        setRepos(filtered)
        setStatus('success')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return { repos, status, githubUser: GITHUB_USER }
}

export function repoThumbnail(repoName: string) {
  return `https://opengraph.githubassets.com/1/${GITHUB_USER}/${repoName}`
}
