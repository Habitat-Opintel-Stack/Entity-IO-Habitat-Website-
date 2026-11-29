/** Return the requested page for a vertical phone swipe, or null for native scrolling. */
export function mobileSwipePage(page: number, last: number, dx: number, dy: number, atTop: boolean, atBottom: boolean): number | null {
  if (Math.abs(dy) <= 60 || Math.abs(dy) <= Math.abs(dx) * 1.25) return null;
  if (dy > 0 && atTop && page > 0) return page - 1;
  if (dy < 0 && atBottom) return page === last ? last - 1 : page + 1;
  return null;
}
