# `ancientcase`

## Name

`ancientcase`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**flatcase / lowercase**

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A naming convention using lowercase characters with no explicit word separator.

- Every character **MUST** be lowercase.
- Separator characters **MUST NOT** be used.
- Word boundaries are not marked at all; they exist only in the reader's understanding.

## Canonical Examples

```text
childrenofthenight
castledracula
nightwatch
blockquote
```

## Noncanonical Examples

```text
childrenOfTheNight       this is batWingCase
children_of_the_night    separators present
CHILDRENOFTHENIGHT       this is ELDERCASE
Childrenofthenight       leading uppercase character
```

## Rationale

Nothing separates the words and nothing is elevated. The form has been stripped of every later
convenience — no capitals to mark boundaries, no punctuation to hold the words apart. It is the
oldest and plainest shape a name can take, and the one every other convention is an improvement on.

## Etymology

From the idea of **the ancient**: a primordial form that predates ornament. In vampire fiction the
oldest creatures are frequently the least adorned — closer to the animal than to the aristocrat.

## Usage Notes

Readability degrades quickly as the number of component words grows. `ancientcase` **SHOULD NOT**
be used for long names; `childrenofthenight` is legible, but a six- or seven-word name in the same
form is not.

```html
<blockquote cite="https://example.com/dracula">
```

```go
package nightwatch
```

```bash
nightwatch --status
```

```text
childrenofthenight.example.com
```

Typical contexts: HTML tag and attribute names, Go package names, some Unix command names, domain
name labels, and short compound identifiers.

A practical hazard: without separators, word boundaries can be genuinely ambiguous. This is a known
source of unfortunate readings in domain names, and it is worth checking a name for them before
adopting it.

## Related Forms

- [`ELDERCASE`](elder-case.md) — the uppercase form of the same structure.
- [`batWingCase`](bat-wing-case.md) — the same separatorless structure with capitals restored to
  mark boundaries.
- [`impaler-case`](impaler-case.md) — the same lowercase text with hyphens restored.
