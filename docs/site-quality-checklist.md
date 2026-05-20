# Scott Capital Site Quality Checklist

Review this checklist before public releases and after major content, route, or design changes.

## Release Checks

- [ ] Build or syntax check passes locally.
- [ ] Homepage loads at `/` without fragile boot, warming, connecting, or loading-forever states.
- [ ] All primary nav links work: Home, Approach, Current Book, Research, Eveningstar AI, About, Contact.
- [ ] All footer/legal links work: Methodology, Disclosures, Privacy, Terms, Fraud Notice, Accessibility, Contact.
- [ ] Research memo routes are reachable from the Research Archive and linked back to the archive.
- [ ] Mobile navigation opens, closes, supports keyboard Escape, and does not create horizontal overflow.
- [ ] No fake claims: no unverified AUM, performance, registrations, clients, offices, credentials, or regulatory status.
- [ ] Stale, delayed, snapshot, or unavailable data is labeled with a visible freshness badge.
- [ ] A visible disclaimer appears on the homepage, Current Book, research, contact, and legal pages.

## Accessibility And Content

- [ ] Each public page has one clear `h1` and a logical heading hierarchy.
- [ ] Header, main content, navigation, sections, articles, and footer use semantic HTML.
- [ ] Images include meaningful `alt` text plus explicit dimensions; decorative imagery is hidden from assistive tech when appropriate.
- [ ] Links and controls are keyboard reachable with visible focus states.
- [ ] Color contrast is checked against the dark institutional theme.
- [ ] Page content remains readable on small mobile screens without clipped text or horizontal scrolling.

## Reliability

- [ ] Market-data failures fall back to calm snapshot or unavailable states.
- [ ] Research and positions show latest available update timestamps when possible.
- [ ] Public client-side JavaScript is minimal and does not emit console noise.
- [ ] Internal links, canonical URLs, sitemap entries, and legal routes are crawlable and directly linkable.
- [ ] Research memo pages include article metadata and remain indexable.
