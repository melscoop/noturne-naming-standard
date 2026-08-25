# Glossary

**The Nocturne Naming Standard — NNS 0.1 — First Blood**

Defined terms used throughout this project. Terms marked *(NNS term)* are official naming
conventions defined in [`specification.md`](specification.md).

---

## General terms

### Nocturne Naming Standard

A vampire-inspired alternative vocabulary for technical naming conventions. NNS renames existing
conventions; it does not define new syntax, alter language grammar, or introduce new characters.
The displayed project name is *The Nocturne Naming Standard*; the repository slug is intentionally
`noturne-naming-standard`.

### NNS

The abbreviation for the Nocturne Naming Standard. Used with a version and release name, as in
*NNS 0.1 — First Blood*.

### conventional name

The pre-existing, widely used name for a naming convention — for example *kebab-case*,
*camelCase*, or *SCREAMING_SNAKE_CASE*. NNS does not deprecate conventional names; both vocabularies
remain valid.

### canonical name

The official NNS term for a convention — for example `impaler-case`. Canonical names must be spelled
exactly as given in the specification, including capitalization and separator characters.

### canonical form

A name that satisfies every capitalization and separator rule defined for its convention.
`children-of-the-night` is canonical `impaler-case`; `Children-Of-The-Night` is not.

### noncanonical form

A name that resembles a convention but violates one or more of its rules — usually by using the
wrong separator, the wrong capitalization, or a repeated separator.

### separator

The character, if any, placed between the component words of a name. NNS conventions use the hyphen
(`-`), underscore (`_`), period (`.`), colon (`:`), forward slash (`/`), or no separator at all.

### component word

One of the semantic words making up a name. In `children-of-the-night` the component words are
*children*, *of*, *the*, and *night*.

### identifier

A name used by a language, format, or system to refer to something. Not every naming convention is
valid as an identifier in every context: `children-of-the-night` is a valid CSS class name but not a
valid JavaScript variable name, because JavaScript reads the hyphen as subtraction.

### naming convention

A repeatable pattern governing the capitalization and separation of the component words of a name.

### normative requirement

A statement using **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, or **MAY** that describes what
is required for conformance *within NNS*. These words carry no authority outside this standard.

### release name

The thematic name attached to an NNS version. The current release is *First Blood*. Reserved future
names are *The Turning*, *Nightfall*, and *The Awakening*.

---

## NNS terms

### `impaler-case` *(NNS term)*

**Conventional equivalent:** kebab-case.
A lowercase naming convention in which words are separated by ASCII hyphens (`-`). The hyphens
visually impale the words together. Named for Vlad III of Wallachia, commonly known as Vlad the
Impaler. The flagship term of NNS.
Example: `children-of-the-night` · [Full document](standards/impaler-case.md)

### `snake_case` *(NNS term)*

**Conventional equivalent:** snake_case — the name is retained unchanged.
A lowercase naming convention in which words are separated by underscores (`_`). NNS does not rename
it, because snakes already fit within vampire, gothic, and occult imagery. No replacement term such
as `vein_case` exists.
Example: `children_of_the_night` · [Full document](standards/snake-case.md)

### `batWingCase` *(NNS term)*

**Conventional equivalent:** camelCase.
A naming convention beginning with a lowercase word in which subsequent words begin with uppercase
letters and no separators are used. The internal capitals rise like raised bat wings.
Example: `childrenOfTheNight` · [Full document](standards/bat-wing-case.md)

### `CountCase` *(NNS term)*

**Conventional equivalent:** PascalCase.
A naming convention in which every component word begins with an uppercase letter and no separators
are used. Named for aristocratic vampire titles such as Count Dracula. The leading uppercase
character is what distinguishes it from `batWingCase`.
Example: `ChildrenOfTheNight` · [Full document](standards/count-case.md)

### `COFFIN_CASE` *(NNS term)*

**Conventional equivalent:** SCREAMING_SNAKE_CASE.
An uppercase naming convention in which words are separated by underscores. The uniform block shape
is heavy, sealed, and immovable.
Example: `CHILDREN_OF_THE_NIGHT` · [Full document](standards/coffin-case.md)

### `blood.case` *(NNS term)*

**Conventional equivalent:** dot.case.
A lowercase naming convention in which words are separated by periods (`.`). The dots are drops of
blood between the words.
Example: `children.of.the.night` · [Full document](standards/blood-case.md)

### `bite:case` *(NNS term)*

**Conventional equivalent:** colon-separated naming.
A naming convention in which components are separated by colons (`:`), which resemble paired fang
punctures. Colon-separated naming is not universally considered a formal "case" convention, but NNS
defines a term for the structure.
Example: `children:of:the:night` · [Full document](standards/bite-case.md)

### `stake/case` *(NNS term)*

**Conventional equivalent:** slash-separated naming.
A naming pattern in which components are separated by forward slashes (`/`) — a stake driven between
them. Especially appropriate for URL paths, file paths, routes, and hierarchical namespaces.
Example: `children/of/the/night` · [Full document](standards/stake-case.md)

### `ancientcase` *(NNS term)*

**Conventional equivalent:** flatcase / lowercase.
A naming convention using lowercase characters with no explicit word separator. An old,
stripped-down, primordial form.
Example: `childrenofthenight` · [Full document](standards/ancient-case.md)

### `ELDERCASE` *(NNS term)*

**Conventional equivalent:** uppercase flatcase.
A naming convention using uppercase characters with no explicit word separator. Named for the Elder
vampire: ancient, powerful, and visually dominant.
Example: `CHILDRENOFTHENIGHT` · [Full document](standards/elder-case.md)
