import type { GitHubStats } from '@/lib/types/github';

/**
 * What the scoreboard shows when GitHub doesn't answer. These are real numbers
 * and events from the day in `syncedAt`, copied from the same public endpoints
 * lib/api/github.ts reads.
 */
export const githubFallback = {
  source: 'fallback',
  publicRepos: 58,
  followers: 21,
  following: 16,
  stars: 41,
  recent: [
    {
      id: '14582049950',
      type: 'PushEvent',
      repo: 'Abdalla-Eldoumani/Abdalla-Eldoumani',
      createdAt: '2026-07-08T21:27:18Z',
    },
    {
      id: '14569323553',
      type: 'PushEvent',
      repo: 'Abdalla-Eldoumani/Abdalla-Eldoumani',
      createdAt: '2026-07-08T17:16:15Z',
    },
    {
      id: '14567349618',
      type: 'PushEvent',
      repo: 'Abdalla-Eldoumani/Abdalla-Eldoumani',
      createdAt: '2026-07-08T16:40:34Z',
    },
    {
      id: '14567261936',
      type: 'PushEvent',
      repo: 'Abdalla-Eldoumani/Abdalla-Eldoumani',
      createdAt: '2026-07-08T16:39:01Z',
    },
    {
      id: '11522341833',
      type: 'WatchEvent',
      repo: 'Younesfdj/gitfut',
      createdAt: '2026-07-08T16:36:49Z',
    },
    {
      id: '11477343814',
      type: 'WatchEvent',
      repo: 'Abdalla-Eldoumani/peregrine',
      createdAt: '2026-07-07T19:39:14Z',
    },
  ],
  syncedAt: '2026-07-08T22:00:00Z',
} satisfies GitHubStats;
