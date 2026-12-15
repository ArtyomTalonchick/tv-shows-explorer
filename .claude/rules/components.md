# Components

The owner's preferences for components: their shape, the Presenter and the View, styles, forms and texts. How the
preferences are collected: `code-style.md`.

## Shape

- A component always has a body: `=> { return (…); }`, so adding a Presenter later changes one line. ESLint
  `no-restricted-syntax`. (#8)
- A component is typed by its variable: `export const Chip: FC<ChipProps> = (props) => { … }`, with
  `import type { FC } from "react"`; never `function Name()`. ESLint `no-restricted-syntax`. (#19)
- Markup comes from a component, never from a plain function or constant that returns JSX. A component whose whole
  markup depends on a case returns early — `if (…) { return …; } return …;` — not `return x ? <A /> : <B />`. (#62)
- One component per screen and per state (loading, list, empty, error); the parent only chooses which to render. (#8)
- The ui-kit is built of small pieces that extend each other: a base `TextInput` (frame, input, end element), and on
  it `Field`, `PasswordField`, `ClearableInput`; a small part (`FieldButton`) rather than one big component that
  does it all (a `SaveField` with Save inside was refused). (#99)
- A part is named by what it shows, not by its parent's name reshuffled: `RatedPoster`, `SharpPoster`,
  `BlurredBackground`, `ShowDetails`, not `CardPoster` inside `PosterCard`; no prefix of the parent's name. (#96)

## Presenter and View

- A Presenter hands a child its props ready, typed by the child's props type, and the View spreads them; the View
  does not take values apart only to put them back together: (#9)

  ```ts
  const pagination: PaginationProps | null = pageCount > 1 ? { page, perPage, total, onPageChange } : null;
  // View: {pagination && <Pagination {...pagination} />}
  ```

  - The ternary is only one form. When the child gets nothing in some case and its ready props are longer than a
    line or need a handler of their own, the Presenter returns early — `if (pageCount <= 1) { return null; }` — and
    builds the props after it, for the case that shows the child. (#50)
  - When the child is the component's whole markup, the Presenter returns the child's props itself, with no wrapper
    around them: `usePresenter = (): PaginationProps | null`, read in the View as
    `const pagination = usePresenter();`. (#76)

- A View that shows one child of several by a key its Presenter chose reads it from a table of components above the
  View, checked with `satisfies Record<Key, FC>`, not a chain of `key === "…" &&`. The key's type is a named type
  exported from the Presenter's file; `UsePresenterResult` stays local: (#64)

  ```tsx
  // FavoritesDrawer.tsx
  const CONTENTS = {
    guest: FavoritesGuest,
    empty: FavoritesEmpty,
    list: FavoritesList,
  } satisfies Record<FavoritesContent, FC>;
  // View: const Content = CONTENTS[content]; … <Content />
  ```

  When the Presenter chooses the key by a named function of its `_logic/_utils/`, the key's type lies there, where
  it first takes part, next to the function that chooses it; the Presenter imports it and re-exports it, so the View
  still reads it from the Presenter's file: `FavoritesDrawer/_logic/_utils/chooseContent.ts` holds `FavoritesContent`,
  and `usePresenter.ts` says `export type { FavoritesContent } from "./_utils/chooseContent"`. (#145)

- A part with logic of its own — a badge that reads the store, decides whether it shows and picks its tone — is a
  child component with its own Presenter (`FavoritesOpener/FavoritesCount`, `FavoritesDrawer/FavoritesTitle`), not
  values the parent reads and hands down. It decides itself whether it shows, and returns `null` (or its plain
  form) when not; the parent renders it with no condition. (#64)

- A component that wraps a Chakra element takes that element's props, and declares only what it adds or changes:
  `Omit<HTMLChakraProps<"input">, "value" | "onChange" | "size"> & { value: string; onChange: (value: string) => void; … }`.
  The Presenter passes the rest on (`...inputProps`); the View spreads it after the component's own styles, so a
  caller can change one, and before the attributes the component relies on, so a caller cannot replace them. `ref` is
  declared by hand: Chakra's prop types leave it out. (#18)

- A prop that hands attributes to a part of the component is named `…Props` by the part, whatever its type narrows
  to: `clearButtonProps` of `SearchInput`, even when it takes only `data-*` attributes. (#135)

- A parent only joins its blocks: a block decides itself what it shows and when, rather than the parent choosing
  it. The analytics page puts the users panel and the history pane side by side, and each reads the address: the
  history pane shows «Choose a user» or the history, and on a phone the users panel hides itself once a user is
  chosen, the history pane shows «All users». Not a switch in `ActivityAdminPage`. (#126, as #64)
  So is the table of the routes: a page decides itself where a user goes who should not see it (`SignInPage` sends
  a signed-in user to the search), not a condition in `App`'s `element`. (#133)

- A tracked click is marked in the View, as `aria-label`: `data-activity="…"` and its `data-activity-*`, literals or
  ready values of the props or the Presenter, written by hand in kebab-case. No function builds the mark and no
  Presenter returns `…TrackingProps`: `<Chip {...chip} data-activity="genreChip" data-activity-genre={genreName} />`.
  A mark that goes through a ui-kit component has a test, `toHaveAttribute("data-activity", …)` on the DOM element:
  TypeScript does not check a hyphenated prop in JSX, so a component that drops it compiles. (#141)

- One prop that says where a component sits (`place: "card" | "list"`) replaces a look variant plus a behaviour
  flag: the component derives both its styles and what it does from it. No unclear flags such as `inList` or
  `announce`. (#56)

## Styles

- A component's styles are style props in its own JSX, not a recipe in the theme. A style repeated inside a
  component becomes a child component (`Pagination/PageButton`), not a shared style object. (#9)
- The theme holds only what is global: tokens, text styles, global CSS, and overrides of Chakra's own components
  (button, skeleton, spinner). (#9)
- An asset has one source: icons are the design sprite, not copies of its paths in code. (#8)
- Styles that depend on a variant (`size`, `tone`) are a table in the component file, above the View: they are pure
  presentation. The Presenter returns only the ready key — the variant with its default applied, or a key it chose
  (`count === 0 ? "zero" : "some"`) — and the View reads the row. The table is checked with `satisfies Record<…>`
  whose keys come from the props type and whose values are Chakra prop types, not only `as const`: a misspelt
  style or a missing variant is then a type error. Values are not checked against the tokens (no `strictTokens`);
  the editor's hints are enough. (#12, #47)

  ```tsx
  // SearchInput.tsx, above the View
  type Size = NonNullable<SearchInputProps["size"]>;
  const SIZE_STYLES = {
    md: { root: { py: "3" }, input: { fontSize: "lg" } },
    sm: { root: { py: "2" }, input: { fontSize: "md" } },
  } satisfies Record<Size, { root: HTMLChakraProps<"label">; input: HTMLChakraProps<"input"> }>;
  // View: const { size } = usePresenter(props); <chakra.label … {...SIZE_STYLES[size].root}>
  ```

- What lies above every page (the announcement banner) shares the screen with the page, not adds a scroll to it: the
  app is a column of the viewport's height, and a page that fills the screen takes the height left (`flex="1"`),
  not a `minH="100dvh"` of its own. (#98)

## Loading

- A loader shows on what was pressed, and only for its own action: each control keeps its own loading state
  (`useLoading(onSave)` of `hooks/loading`), not one read from a value of the store that other actions set too.
  Reset to default spins Reset, not the control whose value it changes; a control that another action holds is off,
  with no spinner. (#99)
- A loader does not move the layout: the spinner takes the place of the label, which stays at opacity 0, so the
  control keeps its width. (#99)

## Forms

- A form is built on react-hook-form: its values, touched fields, errors and submit state are the library's, not
  hand-written state. (#62)

## Texts

- An error says what to do to put it right, or the rule to meet, not what is wrong: «Enter an email like
  name@example.com», «The password needs at least 8 characters», «Enter the same password again», not «The passwords
  don't match». (#81)
