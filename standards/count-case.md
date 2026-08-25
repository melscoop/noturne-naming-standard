# `CountCase`

## Name

`CountCase`

The spelling **MUST** be used exactly as shown.

## Conventional Equivalent

**PascalCase** (also called upper camel case)

## Status

**Official — NNS 0.1**

## Introduced

**NNS 0.1 — First Blood**

## Syntax

> A naming convention in which every component word begins with an uppercase letter and no
> separators are used.

- Every component word, **including the first**, **MUST** begin with an uppercase character.
- Remaining characters **SHOULD** be lowercase. Acronym handling is language-specific and NNS takes
  no position on it.
- Separator characters **MUST NOT** be used.
- The leading uppercase character is the sole structural distinction between `CountCase` and
  [`batWingCase`](bat-wing-case.md).

## Canonical Examples

```text
ChildrenOfTheNight
CastleDracula
NightWatchService
RiseFromTheGrave
```

## Noncanonical Examples

```text
childrenOfTheNight       this is batWingCase
Children_Of_The_Night    separators present
CHILDRENOFTHENIGHT       this is ELDERCASE
Childrenofthenight       internal words not capitalized
```

## Rationale

The convention leads with an uppercase character in the way an aristocratic name leads with a title.
Every word is elevated and nothing is left in lowercase. The form announces itself before it says
anything — which is also, conventionally, what it is used for: types, classes, and the other names
that declare what a thing *is* rather than what it currently holds.

## Etymology

From aristocratic vampire titles, most famously **Count Dracula** in Bram Stoker's 1897 novel. The
convention of the titled, land-owning vampire predates Stoker in English fiction — Lord Ruthven in
John Polidori's *The Vampyre* (1819) is an earlier example — and Stoker's Count is the version that
fixed the image in popular culture.

## Usage Notes

```typescript
class CastleDracula {
    private readonly nightWatch: NightWatchService;
}

type ChildrenOfTheNight = string[];
```

```csharp
public sealed class NightWatchService
{
    public IReadOnlyList<string> ChildrenOfTheNight { get; init; }
}
```

Typical contexts: class names, type names, interfaces, enums, UI components, constructors, and
namespaces across most object-oriented and statically typed languages; exported names in Go.

## Related Forms

- [`batWingCase`](bat-wing-case.md) — identical except for a lowercase first character.
- [`ELDERCASE`](elder-case.md) — the same separatorless structure with every character capitalized.
- [`COFFIN_CASE`](coffin-case.md) — the other convention that signals significance through
  capitalization, used for constants rather than types.
