# View transitions

The owner's preferences for view transitions: where a transition lives and how it moves. How the preferences are
collected: `code-style.md`.

## Where a transition lives

- A view transition: lib gives only the mechanism (`withViewTransition`, `viewTransitionTypeSelector`, and in the
  theme what every transition shares); each scenario is the app's. (#77, #79)
  - It has its own type, a constant in the `constants.ts` of the unit that starts it (or of the common ancestor of
    its users), and its styles are a child `Transition` (an Emotion `<Global>`, nested under
    `viewTransitionTypeSelector(type)`) of the unit that renders both the before and the after:
    `SearchPage/Transition` for the screen swap.
  - A unit with several scenarios has a child per scenario, named by it, each with its own Presenter, not one
    `Transition` holding them all: `SearchResults/ResultsChangeTransition`, `ResultsList/PageChangeTransition`.
  - Each scenario turns off its own animations for reduced motion, by the same selectors.
- A part of the page that several scenarios treat alike is a shared transition the scenarios render with their type,
  not a rule repeated in each, and not a rule in the part itself, which would then know every scenario:
  `SearchResults/_components/SearchBarOnTopTransition` keeps the header above the results that move under it. (#79)
- A page change animates by the page's own boundary, `<PageTransition page="…">` around its element in the table of
  the routes: a change of the page animates, a change of the address inside the page does not. A page opts in by its
  boundary, rather than every in-page link opting out of one boundary around all the pages. (#133)

## How it moves

- A view transition animates only what changes, and as briefly as it reads: while it runs, the page takes no clicks.
  The rest of the page stays in place with no animation (`animation: none` on its groups), and two pictures of one
  place never lie on top of each other: the old one goes at once, or before the new one comes. (#79)
- A transition is short, and an empty moment in it — a frame with no content between the old and the new — is as
  short as can be: the new content starts to come while the frame still moves, as soon as it no longer sticks out of
  the frame, not after the frame stops. `AuthCardTransition`: the card changes its height in `normal`, its content
  fades in from `fast / 3`. A step with nothing to show is cut, not waited out. (#78)
- A transition is never cut by the next one: a change that comes while a transition runs (an answer while the
  skeletons are still coming) waits until it has finished, then plays its own, rather than the browser skipping the
  running one to its end. The wait is accepted: the answer shows a little later. (#107)
