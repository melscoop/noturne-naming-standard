# `ELDERCASE`

## Name

`ELDERCASE`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**uppercase flatcase**

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A naming convention using uppercase characters with no explicit word separator.

- Every alphabetic character **MUST** be uppercase.
- Separator characters **MUST NOT** be used.
- Digits **MAY** appear as part of the name.

## Canonical Examples

```text
CHILDRENOFTHENIGHT
NIGHTWATCH
HTTP
SQL
NNS
```

## Noncanonical Examples

```text
CHILDREN_OF_THE_NIGHT    this is COFFIN_CASE
ChildrenOfTheNight       this is CountCase
childrenofthenight       this is ancientcase
CHILDRENofTHEnight       mixed capitalization
```

## Rationale

Every character stands at full height and nothing interrupts the block. The form dominates the line
by size alone, without needing punctuation, capitalization patterns, or any other device to assert
itself.

## Etymology

From the **Elder vampire** — the oldest of the line, and in most fiction the most powerful. The
convention shares the separatorless structure of [`ancientcase`](ancient-case.md) but presents it at
full stature: the same ancient form, considerably harder to ignore.

## Usage Notes

Like `ancientcase`, `ELDERCASE` **SHOULD NOT** be used for names with many component words. Its
natural home is names that were never multi-word to begin with.

```text
HTTP
SQL
NNS
```

```sql
SELECT name FROM crypts WHERE sealed = TRUE ORDER BY interred DESC;
```

```c
#define NIGHTWATCH 1
```

Typical contexts: acronyms and initialisms, protocol names, SQL keywords, short single-token
constants, and legacy systems restricted to uppercase identifiers.

Where a constant has several component words, [`COFFIN_CASE`](coffin-case.md) **SHOULD** be
preferred: `SUNRISE_TIMEOUT_MS` is legible where `SUNRISETIMEOUTMS` is not.

## Related Forms

- [`ancientcase`](ancient-case.md) — the lowercase form of the same structure.
- [`COFFIN_CASE`](coffin-case.md) — the same uppercase text with underscores restored.
- [`CountCase`](count-case.md) — the other separatorless convention that leads with a capital.
