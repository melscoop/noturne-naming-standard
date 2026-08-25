# The Nocturne Naming Standard

**NNS 0.1 — First Blood**

> A vampire-inspired vocabulary for technical naming conventions.

[**Read the website →**](https://melscoop.github.io/noturne-naming-standard/)

---

## Premise

Naming conventions have accumulated terms such as camelCase, snake_case, PascalCase, and kebab-case.

The Nocturne Naming Standard asks a simple question:

> **What if naming things were considerably more gothic?**

NNS is an **alternative vocabulary**. It renames the conventions we already use, giving each one a
name drawn from vampire folklore, gothic imagery, vampire literature, and the historical figures
associated with vampire mythology.

NNS **does not** change programming-language grammar or syntax. It does not introduce new characters,
new parsers, or new rules for any language. `childrenOfTheNight` is a camelCase identifier before and
after you call it `batWingCase`. Only the terminology changes.

Every NNS term is meant to survive independently of the joke: each has a precise technical
definition, an explicit conventional equivalent, and a rationale linking the metaphor to the actual
shape of the syntax.

---

## Official Terminology — NNS 0.1

| NNS term       | Conventional term    | Example                 |
| -------------- | -------------------- | ----------------------- |
| `impaler-case` | kebab-case           | `children-of-the-night` |
| `snake_case`   | snake_case           | `children_of_the_night` |
| `batWingCase`  | camelCase            | `childrenOfTheNight`    |
| `CountCase`    | PascalCase           | `ChildrenOfTheNight`    |
| `COFFIN_CASE`  | SCREAMING_SNAKE_CASE | `CHILDREN_OF_THE_NIGHT` |
| `blood.case`   | dot.case             | `children.of.the.night` |
| `bite:case`    | colon-separated      | `children:of:the:night` |
| `stake/case`   | slash-separated      | `children/of/the/night` |
| `ancientcase`  | flatcase/lowercase   | `childrenofthenight`    |
| `ELDERCASE`    | uppercase flatcase   | `CHILDRENOFTHENIGHT`    |

---

## The terms

### `impaler-case`

Lowercase words separated by ASCII hyphens (`-`). The flagship term of NNS. The hyphens visually
impale the words together. The name references Vlad III of Wallachia, commonly known as Vlad the
Impaler. Bram Stoker later used the name Dracula for his fictional vampire Count Dracula, although
the exact relationship between the historical Vlad and Stoker's literary character remains debated.
→ [`standards/impaler-case.md`](standards/impaler-case.md)

### `snake_case`

Lowercase words separated by underscores (`_`). NNS recognizes `snake_case` **without renaming it**.

> Some naming conventions were already nocturnal enough.

→ [`standards/snake-case.md`](standards/snake-case.md)

### `batWingCase`

A lowercase first word followed by capitalized subsequent words, with no separators. The internal
capital letters rise out of the identifier like raised bat wings.
→ [`standards/bat-wing-case.md`](standards/bat-wing-case.md)

### `CountCase`

Every component word capitalized, no separators. Named for the aristocratic vampire title — Count
Dracula. The uppercase initial character is what distinguishes it from `batWingCase`.
→ [`standards/count-case.md`](standards/count-case.md)

### `COFFIN_CASE`

Uppercase words separated by underscores. Heavy, sealed, immovable — a coffin.
→ [`standards/coffin-case.md`](standards/coffin-case.md)

### `blood.case`

Lowercase words separated by periods (`.`). The dots are individual drops of blood between the words.
→ [`standards/blood-case.md`](standards/blood-case.md)

### `bite:case`

Components separated by colons (`:`). The colon resembles paired fang punctures. Colon-separated
naming is not universally treated as a formal "case" convention, but NNS defines a term for the
structure because it appears widely in namespaces, scopes, and qualified keys.
→ [`standards/bite-case.md`](standards/bite-case.md)

### `stake/case`

Components separated by forward slashes (`/`) — a stake driven between them. Appropriate for URL
paths, file paths, routes, and hierarchical namespaces.
→ [`standards/stake-case.md`](standards/stake-case.md)

### `ancientcase`

Lowercase characters with no explicit separator. An old, stripped-down, primordial form.
→ [`standards/ancient-case.md`](standards/ancient-case.md)

### `ELDERCASE`

Uppercase characters with no explicit separator. The Elder vampire: ancient, powerful, visually
dominant.
→ [`standards/elder-case.md`](standards/elder-case.md)

---

## Naming philosophy

Do not randomly attach horror words to syntax. Every NNS term uses a coherent vampire vocabulary in
which the metaphor relates to the actual pattern:

| Syntax             | Metaphor                     | Term           |
| ------------------ | ---------------------------- | -------------- |
| `-`                | impaling                     | `impaler-case` |
| `_`                | already serpentine           | `snake_case`   |
| internal capitals  | raised bat wings             | `batWingCase`  |
| leading capitals   | aristocratic title           | `CountCase`    |
| uppercase + `_`    | a sealed coffin              | `COFFIN_CASE`  |
| `.`                | drops of blood               | `blood.case`   |
| `:`                | paired bite marks            | `bite:case`    |
| `/`                | a driven stake               | `stake/case`   |
| flat lowercase     | primordial form              | `ancientcase`  |
| flat uppercase     | the Elder form               | `ELDERCASE`    |

Future terminology must follow the same principle. As `CONTRIBUTING.md` puts it:
**being spooky is not sufficient.**

---

## Documents

- [`specification.md`](specification.md) — the normative specification
- [`glossary.md`](glossary.md) — defined terms
- [`examples.md`](examples.md) — context-aware, valid usage examples
- [`standards/`](standards/) — one document per official convention
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — how to propose a new term

---

## Version

**NNS 0.1 — First Blood** (current)

Reserved future release names:

- NNS 0.2 — The Turning
- NNS 0.5 — Nightfall
- NNS 1.0 — The Awakening

---

## Website

The canonical publication is GitHub Pages:

```text
https://melscoop.github.io/noturne-naming-standard/
```

The site is a plain static site — HTML, CSS, and a small amount of vanilla JavaScript. There is no
build step, no framework, and no package manager. It can be mirrored to any static host by copying
the files.

> Note: the repository slug is intentionally `noturne-naming-standard`, while the displayed project
> name is **The Nocturne Naming Standard**.

---

## Contributing

Proposals for new terminology are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) first — a
proposal must include the proposed term, its conventional equivalent, a canonical example, the
vampire-lore connection, an explanation of why the metaphor fits the syntax, known ambiguities, and
any conflicts with existing terminology.

---

## License

The website source code and repository contents are released under the [MIT License](LICENSE).

The **terminology and specification** are intended to be freely referenced, discussed, quoted,
taught, implemented, and extended. Use `impaler-case` in your documentation. Argue about
`bite:case` in a code review. No permission is required.
