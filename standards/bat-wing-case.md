# `batWingCase`

## Name

`batWingCase`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**camelCase** (also called lower camel case or dromedary case)

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A naming convention beginning with a lowercase word in which subsequent words begin with uppercase
> letters and no separators are used.

- The first character **MUST** be lowercase.
- Each subsequent component word **MUST** begin with an uppercase character.
- Remaining characters **SHOULD** be lowercase. Acronym handling is language-specific and NNS takes
  no position on it.
- Separator characters **MUST NOT** be used; capitalization alone marks word boundaries.

## Canonical Examples

```text
childrenOfTheNight
castleDracula
riseFromTheGrave
hourOfSunset
```

## Noncanonical Examples

```text
ChildrenOfTheNight       this is CountCase
children_Of_The_Night    separators present
childrenofthenight       this is ancientcase
childrenOFTheNight       inconsistent internal capitalization
```

## Rationale

The identifier sits low and level, and the internal capital letters rise abruptly out of it and fall
again. The profile is that of raised bat wings above a low body — the shape of the name literally
describes the shape of the metaphor.

## Etymology

From the **bat**, one of the most persistent forms attributed to vampires in folklore and, notably,
in Bram Stoker's *Dracula*. The association between bats and vampires in European fiction is
substantially later than the folklore itself, and owes much to accounts of blood-feeding bats
encountered in the Americas.

## Usage Notes

`batWingCase` is valid as an identifier in a large share of contemporary languages.

```javascript
const childrenOfTheNight = ["vlad", "lucy", "mina"];

function riseFromTheGrave(hourOfNight) {
    return hourOfNight >= 22;
}
```

```java
List<String> childrenOfTheNight = List.of("vlad", "lucy", "mina");
```

Typical contexts: variables, functions, methods, and properties in JavaScript, TypeScript, Java,
C#, Swift, and Kotlin; unexported names in Go; JSON keys in JavaScript-facing APIs.

The distinction from [`CountCase`](count-case.md) is the first character and nothing else. In many
codebases the two conventions are used together — `CountCase` for types, `batWingCase` for their
members.

## Related Forms

- [`CountCase`](count-case.md) — the same structure with the first word also capitalized.
- [`ancientcase`](ancient-case.md) — the same separatorless structure with no capitals at all.
- [`snake_case`](snake-case.md) — the usual alternative in languages that mark word boundaries with
  separators rather than capitals.
