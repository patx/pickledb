const contents = document.querySelector('nav[aria-label="Contents"]');
const sections = Array.from(contents.querySelectorAll('a'), link => ({
  link,
  heading: document.getElementById(link.hash.slice(1))
}));
let currentLink;

function updateContents() {
  const visible = sections.filter(({ link }) => link.getClientRects().length);
  if (!visible.length) return;
  const readingLine = parseFloat(getComputedStyle(visible[0].heading).scrollMarginTop) + 2;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  let active = visible[0];
  for (const section of visible) {
    if (!atEnd && section.heading.getBoundingClientRect().top > readingLine) break;
    active = section;
  }

  if (currentLink !== active.link) {
    currentLink?.removeAttribute('aria-current');
    currentLink = active.link;
    currentLink.setAttribute('aria-current', 'location');
  }
  if (contents.scrollWidth > contents.clientWidth) {
    const link = currentLink.getBoundingClientRect();
    const bar = contents.getBoundingClientRect();
    if (link.left < bar.left) contents.scrollLeft += link.left - bar.left;
    else if (link.right > bar.right) contents.scrollLeft += link.right - bar.right;
  }
}

window.addEventListener('scroll', updateContents, { passive: true });
window.addEventListener('resize', updateContents);
window.addEventListener('pageshow', updateContents);
updateContents();
