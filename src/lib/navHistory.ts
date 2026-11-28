// Tracks whether the homepage was rendered earlier in this browser session
// (client-side). Lets a project page's BACK button use real history — which
// returns to the homepage at the same scroll position — and fall back to a
// plain link home when the project page was opened directly from a URL.
let homeVisited = false;

export function markHomeVisited() {
  homeVisited = true;
}

export function wasHomeVisited() {
  return homeVisited;
}
