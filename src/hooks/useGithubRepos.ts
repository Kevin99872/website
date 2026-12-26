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

// GitHub allows 60 anonymous requests per hour, so reuse the list within a visit.
const CACHE_KEY = 'github-repos'
const CACHE_MS = 10 * 60 * 1000

function readCache(): GithubRepo[] | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null')
    return cached && Date.now() - cached.at < CACHE_MS ? cached.repos : null
  } catch {
    return null
  }
}

function writeCache(repos: GithubRepo[]) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }))
  } catch {
    // Storage is full or blocked: the next visit just fetches again.
  }
}

type Status = 'loading' | 'success' | 'error'

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[]>(() => readCache() ?? [])
  const [status, setStatus] = useState<Status>(() => (readCache() ? 'success' : 'loading'))

  useEffect(() => {
    if (readCache()) return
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
        writeCache(filtered)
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
