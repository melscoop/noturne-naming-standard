# `snake_case`

## Name

`snake_case`

NNS recognizes this convention **without renaming it**.

> Some naming conventions were already nocturnal enough.

A replacement term such as `vein_case` **MUST NOT** be introduced.

## Conventional Equivalent

**snake_case** — the conventional name is retained exactly as-is.

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A lowercase naming convention in which words are separated by underscores (`_`).

- Every character **MUST** be lowercase.
- Component words **MUST** be separated by a single underscore (`U+005F`).
- Consecutive underscores **SHOULD NOT** appear within a name.
- Leading and trailing underscores carry language-specific meaning — for example, privacy
  conventions in Python — and **SHOULD NOT** be treated as part of NNS canonical form.

## Canonical Examples

```text
children_of_the_night
castle_dracula
blood_moon_rising
hour_of_sunset
```

## Noncanonical Examples

```text
Children_Of_The_Night      uppercase characters
CHILDREN_OF_THE_NIGHT      this is COFFIN_CASE
children__of__the__night   consecutive separators
children-of-the-night      this is impaler-case
```

## Rationale

The underscore lies along the baseline, low and horizontal, connecting words without rising above
them. It is already a form associated with something that moves close to the ground.

More practically: NNS renames conventions whose names have no evocative connection to the syntax.
`snake_case` is not one of them. The existing term is descriptive, memorable, and already at home in
vampire, gothic, and occult imagery. Renaming it would be decoration, not terminology — precisely
what NNS avoids.

## Etymology

Retained from existing practice. NNS claims no origin for this term, and no vampire-lore rename is
proposed for it.

## Usage Notes

`snake_case` is valid as an identifier in most languages that do not favour capitalization for word
boundaries.

```python
children_of_the_night = ["vlad", "lucy", "mina"]

def rise_from_the_grave(hour_of_night):
    return hour_of_night >= 22
```

```rust
let children_of_the_night = vec!["vlad", "lucy", "mina"];
```

```sql
SELECT castle_name FROM children_of_the_night;
```

Typical contexts: identifiers in Python, Ruby, Rust, and C; SQL column and table names; shell
variables; and many configuration formats.

## Related Forms

- [`COFFIN_CASE`](coffin-case.md) — the uppercase form of the same structure.
- [`impaler-case`](impaler-case.md) — the same lowercase structure with hyphens.
- [`blood.case`](blood-case.md) — the same lowercase structure with periods.
- [`ancientcase`](ancient-case.md) — the same lowercase text with the separators removed.
