# `stake/case`

## Name

`stake/case`

The spelling **MUST** be used exactly as shown. The term `moon/case` **MUST NOT** be used; it is not
an NNS term.

## Conventional Equivalent

**slash-separated naming** (also called path case)

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A naming pattern in which components are separated by forward slashes (`/`).

- Components **MUST** be separated by a single forward slash (`U+002F`).
- Capitalization is **NOT** constrained by this convention. Components **SHOULD** be lowercase in
  URL paths, where case sensitivity varies by server.
- A leading slash **MAY** be present where it carries meaning, such as an absolute path or a
  root-relative URL.
- Consecutive slashes **SHOULD NOT** appear within a name.
- Backslashes (`\`) **MUST NOT** be used as the canonical separator.

## Canonical Examples

```text
children/of/the/night
stories/transylvania/castle-dracula
api/v1/children-of-the-night
archives/vlad/1462
```

## Noncanonical Examples

```text
children\of\the\night      backslash separators
children//of//the//night   consecutive separators
children|of|the|night      wrong separator
```

## Rationale

The forward slash is a single upright stroke, leaning, driven between two components and through the
line that separates them. Among all the separators in the standard it is the only one that is
angled — it does not rest on the baseline or float at mid-height; it passes through.

## Etymology

From the **wooden stake**, the implement most consistently associated with the destruction or
immobilization of vampires in European folklore and in later fiction. Folkloric accounts vary
considerably in method, material, and intended effect; the single decisive stake through the heart
is largely a convention of literature and film rather than a uniform folk practice.

## Usage Notes

```text
stories/transylvania/castle-dracula
api/v1/children-of-the-night
archives/vlad/1462
```

```text
GET  /api/v1/children-of-the-night
POST /api/v1/children-of-the-night/:id/rise
```

```text
/var/log/night-watch/sunrise.log
docs/standards/impaler-case.md
```

Typical contexts: URL paths, file system paths, HTTP routes, repository paths, object storage keys,
and hierarchical namespaces generally.

`stake/case` is a **composite** convention: it governs the relationship between components, not the
spelling of the components themselves. In practice those components are very often
[`impaler-case`](impaler-case.md), as in `api/v1/children-of-the-night`. The two conventions are
complementary, not alternatives.

## Related Forms

- [`impaler-case`](impaler-case.md) — the convention most commonly used *within* `stake/case`
  components.
- [`blood.case`](blood-case.md) — the other hierarchical convention; periods tend to name
  namespaces where slashes name paths.
- [`bite:case`](bite-case.md) — the other convention with no capitalization rule.
