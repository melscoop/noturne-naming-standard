# `bite:case`

## Name

`bite:case`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**colon-separated naming**

Colon-separated naming is **not** universally considered a formal "case" convention, and NNS does
not claim otherwise. NNS defines a term for the structure because it appears widely enough — in
namespaces, scopes, and qualified keys — to deserve one.

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A naming convention in which components are separated by colons (`:`).

- Components **MUST** be separated by a single colon (`U+003A`).
- Capitalization is **NOT** constrained by this convention. Individual components **MAY** use any
  internal convention appropriate to their context.
- A name **MUST NOT** begin or end with a colon.
- Double colons (`::`) are a distinct scope-resolution operator in several languages and **SHOULD
  NOT** be treated as canonical `bite:case`.

## Canonical Examples

```text
children:of:the:night
cache:session:active
archives:vlad:read
xml:lang
repo:write
```

## Noncanonical Examples

```text
children::of::the::night   scope resolution, not bite:case
children;of;the;night      wrong separator
:children:of:the:night     leading separator
children:of:the:night:     trailing separator
```

## Rationale

The colon is two small marks, vertically paired and closely spaced. It is the clearest typographic
match in the entire standard: it looks like the shape left by a pair of fangs.

The metaphor also fits the semantics. A colon joins two things by qualifying one with the other —
the left side leaves its mark on the right.

## Etymology

From the **vampire bite**, the act by which vampirism is transmitted in most folklore and fiction,
and the source of the two-puncture wound that became a fixed visual convention in later
illustration and film.

## Usage Notes

```xml
<node xml:lang="en" xlink:href="#castle-dracula" />
```

```text
repo:read
repo:write
archives:vlad:read
```

```text
cache:session:active
children:of:the:night
```

```css
.children-of-the-night:hover {
    color: var(--crimson);
}
```

```yaml
children:
  of:
    the:
      night: true
```

Typical contexts: XML and SVG namespace prefixes, OAuth and API permission scopes, Redis key
namespaces, CSS pseudo-classes and pseudo-elements, YAML mappings, and qualified cache keys.

`bite:case` is almost never valid as a bare identifier. Demonstrate it in keys, scopes, and
namespaces rather than in variable declarations.

## Related Forms

- [`blood.case`](blood-case.md) — the other punctuation-separated namespace convention.
- [`stake/case`](stake-case.md) — the other convention with no capitalization rule, used for paths.
- [`impaler-case`](impaler-case.md) — frequently used for the individual components within a
  `bite:case` key.
