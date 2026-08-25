# `blood.case`

## Name

`blood.case`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**dot.case**

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A lowercase naming convention in which words are separated by periods (`.`).

- Every character **SHOULD** be lowercase. Uppercase variants exist in practice — for example,
  Java package-qualified class names — but fall outside canonical `blood.case`.
- Component words **MUST** be separated by a single full stop (`U+002E`).
- A name **MUST NOT** begin or end with a period.
- Consecutive periods **MUST NOT** appear.

## Canonical Examples

```text
children.of.the.night
castle.dracula.tower
app.night.watch
com.example.nightwatch
```

## Noncanonical Examples

```text
children..of..the..night   consecutive separators
.children.of.the.night     leading separator
children.of.the.night.     trailing separator
Children.Of.The.Night      uppercase characters
```

## Rationale

Each period is a small, round mark left on the line between two words. That is exactly what a drop
of blood looks like: minimal, deliberate, and unmistakably a trace of something that passed through.

The convention also carries an implicit hierarchy — `app.night.watch` reads outward from the general
to the specific — and a trail of drops likewise leads somewhere.

## Etymology

From **blood**, the substance central to nearly every account of vampirism across folklore,
literature, and film.

## Usage Notes

```java
package com.example.children.of.the.night;
```

```properties
children.of.the.night.enabled=true
castle.dracula.tower.height=42
```

```json
{
  "castle.dracula.welcome": "Enter freely and of your own will.",
  "night.watch.warning": "The sun rises in one hour."
}
```

Typical contexts: namespaces, package names, configuration keys, translation and localization keys,
log categories, analytics event names, and dotted property paths.

Because the period is also the member-access operator in most languages, `blood.case` is generally a
**key or namespace** convention rather than a bare identifier convention. `children.of.the.night` as
an expression means something quite different from `children.of.the.night` as a config key.

## Related Forms

- [`impaler-case`](impaler-case.md) — the same lowercase structure with hyphens.
- [`snake_case`](snake-case.md) — the same lowercase structure with underscores.
- [`stake/case`](stake-case.md) — the other hierarchical convention; slashes tend to be used for
  paths and routes where periods are used for namespaces.
- [`bite:case`](bite-case.md) — another separator-defined convention with no capitalization rule.
