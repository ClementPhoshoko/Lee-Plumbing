# Homepage Responsiveness Plan

This document defines the responsive behavior for the Lee Plumbing homepage. It is the implementation reference for `src/pages/HomePage.jsx` and its styles in `src/styles/layout.css`. Keep the existing design tokens in `src/styles/tokens.css` as the source for colors, type, spacing, radii, and motion timing.

## Responsive goals

- Keep the page readable, calm, and usable from narrow phones through wide desktop screens.
- Let content and available space determine layout changes. Breakpoints are checkpoints, not device labels.
- Prefer fluid sizing with `min()`, `max()`, and `clamp()` where it avoids abrupt jumps.
- Avoid horizontal page overflow, clipped text, fixed-height content blocks, and layout shifts during animation.
- Preserve the same content and task order at every viewport. Reflow content; do not hide important information.
- Respect keyboard input, touch targets, and the user's reduced-motion preference.

## Breakpoint checkpoints

Use the existing project breakpoints as starting points and adjust only when the content no longer fits cleanly:

| Range | Layout intent |
| --- | --- |
| Above 1120px | Full desktop composition with spacious two-column sections and three service/review columns. |
| 901–1120px | Compact desktop composition. Tighten gaps and typography before changing the content order. |
| 701–900px | Tablet composition. Collapse the site navigation to its mobile menu; use two-column service and review layouts where they fit. |
| 561–700px | Narrow tablet / large phone. Stack the hero and reduce multi-column content as needed. |
| Up to 560px | Phone composition. Use one-column content, compact section spacing, and full-width controls where appropriate. |

Do not add breakpoints solely for named device models. Test the actual layout near each checkpoint and at intermediate widths.

At tablet and mobile widths, the upper utility bar shows the Request a quote action in place of its supporting message. Keep the contact action visible and aligned without wrapping over the viewport edge.

## Shared page frame

- Use the tokenized `.container` width and gutter. Keep content centered and prevent child grids from exceeding it.
- Apply `min-width: 0` to grid and flex children that contain long text or images.
- Use `minmax(0, 1fr)` for flexible grid columns. Set `max-width: 100%` on media and controls.
- Keep the browser as the vertical scroll container. The reviews track is the only intentional horizontal scrolling region on the homepage.
- Use intrinsic content height. Avoid fixed heights for text sections and cards; constrain images with aspect ratios or `clamp()` only where the visual composition needs it.
- Keep headings and paragraphs at readable measure. Use fluid typography and allow natural wrapping; do not force line breaks for specific screen widths.

## Shared navigation and footer

- Keep the desktop navigation and full mega menu while they fit without squeezing the logo, links, or call action. At the tablet breakpoint (900px and below), use the mobile menu and its collapsible Services list.
- Keep the mobile menu within the viewport height with its own vertical scrolling when needed. Main menu rows and service submenu rows should provide at least a 44px touch target.
- At tablet and mobile widths, show the Request a quote action in the upper utility bar in place of the supporting message. Hide the email on narrow phones when space is limited; retain Contact Us.
- Footer: use four columns on wide screens, two columns on tablet and standard phones, then one column on very narrow phones (380px and below). Keep the brand description and contact information readable at every width.
- Allow long email addresses, legal entity names, and service labels to wrap. Footer links and contact links should remain easy to tap without creating horizontal page overflow.
- Keep footer content in a logical reading order when columns collapse. Do not hide contact details or navigation links on mobile.

## Homepage sections

### Hero

- Wide screens: keep copy and image side by side, with a fluid gap and balanced column widths.
- At tablet widths, keep the image and copy side by side while each remains comfortable. On mobile widths (700px and below), hide the hero image and let the copy and actions use the full container width.
- Let the heading scale with `clamp()` and wrap naturally. Keep the image's height responsive and its crop intentional.
- Keep the brush divider full width, pointer-transparent, and clear of the content. Reduce its height on phones while retaining the same edge shape.

### Services

- Wide screens: three equal columns.
- Tablet: two columns if each card retains a comfortable text measure.
- Phone: one column. Keep image ratios consistent and descriptions readable without truncation.
- Maintain consistent card content flow so links stay easy to locate. Avoid horizontal scrolling for the service list.

### Who we serve

- Wide screens: image and copy in two columns, vertically aligned.
- Tablet and phone: stack image before copy. Scale the image down with a bounded width and preserve its crop.
- Change the checklist to one column when two columns make text wrap awkwardly. Do not let check icons shrink or detach from their labels.

### Approach

- Wide screens: heading and explanatory paragraph in two columns.
- Tablet and phone: stack them in reading order with a moderate gap.
- Keep the section's brush divider attached to its bottom edge and filled with the following section's background color.

### Customer reviews

- Keep the review list as a horizontal, keyboard-focusable carousel with visible previous/next controls.
- Wide screens: show three review items at a time; tablet: two; phone: one item with a small visible portion of the next item to indicate horizontal scrolling.
- Controls must remain reachable and accurately reflect whether more content exists in either direction. Keep touch targets at least 44px where possible.
- Allow swipe, trackpad, scrollbar, keyboard, and arrow controls. Keep snapping gentle and avoid automatic movement.
- Do not create a nested vertical scroller. Review cards should grow to fit their quote text.

### Contact section

- Wide screens: align avatar, message, and actions in one row.
- Tablet: keep the avatar beside the copy where both remain readable, then place actions below or in a separate column.
- Phone: stack avatar, copy, and actions. Avoid cropping the avatar or forcing a large empty image area.
- Keep the brush divider below all contact content with enough reserved bottom padding.

## Images and media

- Use responsive width and intrinsic/aspect-ratio sizing; never allow an image to set the page's minimum width.
- Keep image crops centered by default. Use per-image focal positions only when the subject requires it.
- Use `object-fit: cover` for editorial thumbnails and `contain` where the entire subject must remain visible.
- Lazy-load below-the-fold images. Keep placeholders at the final rendered size to prevent layout shifts.
- Supply descriptive alt text for informative photos and empty alt text for decorative imagery.

## Motion and transitions

- Keep scroll reveals short, subtle, and limited to opacity and small translations. Do not animate layout dimensions, use parallax, or hijack page scrolling.
- Reveal nearby content with modest stagger only. Avoid long chained delays that keep content hidden after it enters view.
- On narrow viewports, reduce or remove directional travel and stagger so motion does not feel crowded or slow.
- Content must remain visible if `IntersectionObserver` is unavailable, JavaScript fails, or reduced motion is enabled.
- Under `prefers-reduced-motion: reduce`, remove reveal transforms and transitions, disable smooth scrolling and shimmer, and keep all content immediately visible.
- Test reveals while scrolling both down and up. Elements should not flash, remain hidden, or block keyboard focus when they are offscreen.

## Accessibility and input

- Preserve semantic heading order, landmarks, lists, and link/button roles at every width.
- Do not rely on hover for navigation, explanations, or actions. Interactive elements need keyboard focus styling and touch-friendly behavior.
- Keep text contrast and focus indicators consistent with the design tokens.
- Check zoom/reflow at 200% and narrow viewport widths; page content should not require horizontal scrolling.
- Ensure the horizontal review track can be focused and operated without a pointer.

## Responsive review checklist

- [ ] Check phone widths around 320px, 360px, 390px, and 560px.
- [ ] Check tablet widths around 700px, 768px, and 900px.
- [ ] Check desktop widths around 1024px, 1120px, 1280px, and 1440px or wider.
- [ ] Check widths immediately above and below each active breakpoint.
- [ ] Confirm there is no horizontal page scroll; only the reviews carousel may scroll horizontally.
- [ ] Confirm long headings, email/phone values, service copy, and review quotes wrap without clipping.
- [ ] Confirm every image loads without changing the surrounding layout.
- [ ] Confirm mobile navigation, review controls, phone links, and quote actions are reachable by keyboard and touch.
- [ ] Test normal motion and `prefers-reduced-motion: reduce`.
- [ ] Verify the build and inspect the homepage in a browser at representative sizes before release.
