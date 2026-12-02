/** Safe for the browser. Forms post here directly, so LaunchKit's rate limit counts per visitor. */
export const publicApiUrl = (process.env.NEXT_PUBLIC_LAUNCHKIT_URL ?? 'http://localhost:8080').replace(/\/$/, '');
