# `impaler-case`

## Name

`impaler-case`

## Conventional Equivalent

**kebab-case** (also called dash-case, hyphen-case, or lisp-case)

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A lowercase naming convention in which words are separated by ASCII hyphens (`-`).

- Every character **MUST** be lowercase.
- Component words **MUST** be separated by a single ASCII hyphen-minus (`U+002D`).
- A name **MUST NOT** begin or end with a hyphen.
- Consecutive hyphens **SHOULD NOT** appear.
- Non-ASCII dashes such as the en dash (`–`) or em dash (`—`) **MUST NOT** be used as separators.

## Canonical Examples

```text
children-of-the-night
vlad-the-impaler
castle-dracula
rise-from-the-grave
room-237
```

## Noncanonical Examples

```text
Children-Of-The-Night      uppercase characters
children_of_the_night      this is snake_case
children--of--the--night   consecutive separators
-children-of-the-night     leading separator
children-of-the-night-     trailing separator
children–of–the–night      en dashes, not ASCII hyphens
```

## Rationale

The hyphen sits between words at the vertical midpoint of the line and runs through each pair in
turn. The metaphor is direct: the hyphens impale the individual words and hold them together in a
single row.

`impaler-case` is the flagship term of NNS.

## Etymology

The term references **Vlad III of Wallachia, commonly known as Vlad the Impaler**. Bram Stoker later
used the name Dracula for his fictional vampire Count Dracula, although the exact relationship
between the historical Vlad and Stoker's literary character remains debated.

## Usage Notes

`impaler-case` is not valid as an identifier in most programming languages, because the hyphen is
usually the subtraction operator. In JavaScript, `children-of-the-night` is parsed as
`children - of - the - night`.

Demonstrate it in contexts where it is genuinely valid:

```text
children-of-the-night.html
/images/castle-on-the-hill.jpg
https://example.com/children-of-the-night
```

```css
.children-of-the-night {
    display: block;
}
```

```html
<div class="children-of-the-night">
```

```json
{
  "children-of-the-night": true
}
```

Typical contexts: CSS class names, HTML attribute values, URL path segments, file names, CLI flags,
JSON and YAML keys, Git branch names, and package names.

## Related Forms

- [`snake_case`](snake-case.md) — the same lowercase structure with underscores instead of hyphens.
- [`blood.case`](blood-case.md) — the same lowercase structure with periods.
- [`stake/case`](stake-case.md) — composes with `impaler-case`; path components are frequently
  `impaler-case` themselves, as in `api/v1/children-of-the-night`.
- [`ancientcase`](ancient-case.md) — the same lowercase text with the separators removed.
