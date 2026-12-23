/** True on a live match screen, `/[game]/play`, where the shell stops offering a game switch. */
export function isMatchRoute(pathname: string): boolean {
  return /^\/(cards|domino)\/play\/?$/.test(pathname)
}
