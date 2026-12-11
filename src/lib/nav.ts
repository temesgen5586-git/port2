/** True when `href` is the current page (or a parent of it, e.g. /projects for /projects/exam-system). */
export function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}
