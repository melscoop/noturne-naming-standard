# `COFFIN_CASE`

## Name

`COFFIN_CASE`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**SCREAMING_SNAKE_CASE** (also called CONSTANT_CASE or UPPER_SNAKE_CASE)

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> An uppercase naming convention in which words are separated by underscores.

- Every alphabetic character **MUST** be uppercase.
- Component words **MUST** be separated by a single underscore (`U+005F`).
- Consecutive underscores **SHOULD NOT** appear within a name.
- Digits **MAY** appear as part of component words.

## Canonical Examples

```text
CHILDREN_OF_THE_NIGHT
MAX_COFFIN_CAPACITY
SUNRISE_TIMEOUT_MS
CASTLE_DRACULA_API_URL
```

## Noncanonical Examples

```text
children_of_the_night     this is snake_case
Children_Of_The_Night     mixed capitalization
CHILDRENOFTHENIGHT        this is ELDERCASE
CHILDREN-OF-THE-NIGHT     wrong separator
```

## Rationale

Uniform uppercase gives every character the same height, producing an unbroken rectangular block,
and the underscores close the gaps along the baseline. The result is heavy, sealed, and immovable —
the shape of something not meant to be opened.

The metaphor extends to the semantics: the values named this way are, by convention, not meant to be
changed either.

## Etymology

From the **coffin**, the resting place attributed to vampires in folklore and in nearly every
literary and cinematic depiction. In Stoker's *Dracula* the Count's boxes of Transylvanian earth
serve this function, and disrupting them is central to the novel's plot.

## Usage Notes

```javascript
const MAX_COFFIN_CAPACITY = 1;
const SUNRISE_TIMEOUT_MS = 30_000;
```

```bash
export CHILDREN_OF_THE_NIGHT=true
export CASTLE_DRACULA_API_URL="https://example.com/api/v1"
```

```c
#define MAX_COFFIN_CAPACITY 1
```

Typical contexts: constants, compile-time values, environment variables, feature flags, and
configuration keys.

Because `COFFIN_CASE` is visually loud, it **SHOULD** be reserved for names that genuinely warrant
the emphasis. A file full of `COFFIN_CASE` communicates nothing, because nothing stands out.

## Related Forms

- [`snake_case`](snake-case.md) — the lowercase form of the same structure.
- [`ELDERCASE`](elder-case.md) — the same uppercase text with the separators removed.
- [`CountCase`](count-case.md) — the other convention that signals significance through
  capitalization, used for types rather than constants.
