# Letters to the Space

Static HTML/CSS source for **letterstothespace.com**.

## Structure
- `index.html` — persistent soundtrack shell; `space-view.html` — visual universe
- `site-navigation.js` — real route URLs, history and scroll restoration
- `wormhole.js` — existing star and constellation behavior (unchanged)
- `letters/index.html` — static index of published standalone letters
- `letters/*/index.html` — individual letter pages (unchanged)
- `sitemap.xml` and `robots.txt` — machine-readable discovery

## Published standalone letters (21)
- [Always Here](letters/always-here/index.html)
- [Born Again](letters/born-again/index.html)
- [December 31st](letters/december-31st/index.html)
- [For All the People I Couldn't Keep](letters/for-all-the-people-i-couldnt-keep/index.html)
- [For the People Who Stayed](letters/for-the-people-who-stayed/index.html)
- [Going Rogue](letters/going-rogue/index.html)
- [If a Leaf Falls Quietly](letters/if-a-leaf-falls-quietly/index.html)
- [Invisible :)](letters/invisible/index.html)
- [Ordinary](letters/ordinary/index.html)
- [Remember Me](letters/remember-me/index.html)
- [Someone Who Remembers](letters/someone-who-remembers/index.html)
- [The Future I Had Already Met](letters/the-future-i-had-already-met/index.html)
- [The Goodbye You'll Never Hear](letters/the-goodbye-youll-never-hear/index.html)
- [The Raffle](letters/the-raffle/index.html)
- [The Space Between Our Words](letters/the-space-between-our-words/index.html)
- [This Is Where I Leave the Light](letters/this-is-where-i-leave-the-light/index.html)
- [Three Dots](letters/three-dots/index.html)
- [Too Much](letters/too-much/index.html)
- [Vanishing](letters/vanishing/index.html)
- [When the Future Went Quiet](letters/when-the-future-went-quiet/index.html)
- [When I'm Ready](letters/when-im-ready/index.html)

## Visibility
The **Almost** constellation remains intentionally hidden from the main space and is excluded from this index and sitemap. Its direct URL is unchanged. Far, Far Away Easter eggs remain unlisted in the public letter index and sitemap. The original letter prose remains canonical.

## Deployment
Deploy the repository contents to the hosting document root. All files are UTF-8. The prose is canonical and must not be rewritten without permission.

## Star lifecycles

The Observatory lives at `/observatory/`. It edits `preview/star-lifecycles.json`, the shared lifecycle schedule. The public homepage loads and validates this JSON, using a known-good fallback if it cannot be loaded. See `observatory/README.md` for access, publishing and recovery instructions.

A `null` deadline leaves a star active; ISO 8601 timestamps with an explicit offset schedule its move to `far-away` or `far-far-away`. The same anchor remains clickable. The author's tale is an independent Easter egg. Existing positions and the two special distant designs are retained. Dates use the visitor's clock. No timers or countdowns appear in the public Space. The schedule and its Git history are public; it is not a privacy or access-control mechanism.

## Hidden journeys

The main Space keeps its existing distant stars visible and clickable. The Last Choice is an exception: it is only discoverable inside The Great Silence. A stationary 1.5-second primary-pointer hold on empty sky travels forward when started in the upper half (main → Far Away → Far, Far Away → The Great Silence → main), and backward when started in the lower half (main → The Great Silence → Far, Far Away → Far Away → main). Both directions wrap; movement, scroll, release, multitouch and cancellation abort the hold. Clicking a distant star from the main Space takes the cinematic shortcut straight to its assigned realm, then automatically opens the original letter or constellation. On touch the first tap still discovers the star; the second opens it. Returning from its content leaves the reader in that realm; browser Back can return to main. No public link, hint, route label or wheel/swipe override is added. Alt+Shift+Space or Alt+Shift+Up travels forward, Alt+Shift+Down backward on an unfocused sky. The distant pages are noindex and not in the sitemap. The two existing distant skies use the same Observatory schedule and display only their own stars; the independent author Easter egg belongs to Far, Far Away. The Great Silence has a nearly black CSS sky, a very sparse static background field, a 4.8-second inbound flight, and a permanent star for The Last Choice. It is previewable in the Observatory without changing the lifecycle schema or schedule. The realm and letter are unlisted and noindex, not private or access-controlled. The original positions and art remain intact on main. Returning from a letter restores its originating realm. The soundtrack lives in the persistent shell. Reduced-motion mode switches without the cinematic flight.

### Cinematic realm artwork

The preferred distant backgrounds are `preview/art/far-away.webp` and `preview/art/far-far-away.webp`. The new photographic-style assets must be uploaded to those exact paths; they are 3840 × 2160 exports upscaled from the original generated artwork. Until they are present, the existing SVG backgrounds remain functional fallbacks. Only the distant realm styles and their prewarming use these paths. The main Space uses the original wide, quieter artwork at `preview/cosmic-hero.webp`. The brighter alternate at `preview/art/cosmic-hero.webp` is retained in the repository but is not used as the main background.

Ordinary relocated stars reuse their original foreground markup and visual CSS in a scaled, isolated miniature within the same anchor. The main sky retains faint distant markers; the actual destinations reveal the preserved visual forms (55% in Far Away, 32% in Far, Far Away). Afterlight, 75 Minutes and the author Easter egg retain their bespoke designs. The Observatory can preview each destination without publishing or changing the lifecycle schedule.

### Stationary distant stars

Retired anchors always belong to the fixed background layer. Their percent positions are independent of the scrollable foreground. The lifecycle engine immediately applies its last validated schedule, then requests the live schedule with cache bypass; it rechecks on focus, visibility, realm changes and every 60 seconds while visible (15-second retry on network failure). The compiled fallback is a snapshot of the schedule at this release. The optional miniature cannot prevent the underlying anchor from relocating. No published deadlines or positions are changed by this rendering update.
