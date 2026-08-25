# The Nocturne Naming Standard — Specification

**NNS 0.1 — First Blood**

> A vampire-inspired vocabulary for technical naming conventions.

---

## 1. Scope

This document specifies the canonical terminology of the Nocturne Naming Standard (NNS), version
0.1, release name *First Blood*.

NNS defines alternative names for naming conventions that already exist in software engineering and
technical writing. NNS is a **vocabulary**, not a language, a linter, a parser, or a syntax.

NNS **MUST NOT** be interpreted as altering the grammar, lexical rules, or semantics of any
programming language, markup language, data format, or protocol. An identifier written as
`childrenOfTheNight` is a camelCase identifier; NNS names that pattern `batWingCase` and changes
nothing else about it.

## 2. Normative terminology

The key words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** in this document
indicate normative requirements *within NNS*. They describe what is required in order for a name,
document, or implementation to be considered conformant with this standard. They carry no authority
outside NNS.

- **MUST** — an absolute requirement of this specification.
- **MUST NOT** — an absolute prohibition of this specification.
- **SHOULD** — a strong recommendation; valid reasons may exist to deviate, and the full
  implications must be understood before doing so.
- **SHOULD NOT** — a strong recommendation against; deviation requires the same care.
- **MAY** — an optional item; implementations are free to include or omit it.

## 3. Definitions

**Naming convention** — a repeatable pattern governing capitalization and separation of the
component words of a name.

**Conventional name** — the pre-existing, widely used name for a convention (for example,
*kebab-case*).

**Canonical NNS name** — the official NNS term for that convention (for example, `impaler-case`).

**Canonical form** — a name that satisfies every capitalization and separator rule defined for its
convention.

**Separator** — the character, if any, placed between component words.

**Identifier** — a name used by a language, format, or system to refer to something. Not every
naming convention is valid as an identifier in every context; see §5.

**Component word** — one of the semantic words making up a name.

## 4. General rules

1. A conformant document **MUST** use the canonical NNS spelling exactly as given in §6, including
   capitalization and separator characters.
2. A conformant document **SHOULD** state the conventional equivalent on first use of an NNS term,
   for the benefit of readers unfamiliar with NNS.
3. NNS terms **MUST NOT** be presented as replacing the conventional terms. Both vocabularies are
   valid; NNS is an alternative, not a deprecation.
4. Examples **SHOULD** be presented in a context where the named convention is actually valid
   (see §5).
5. Historical and literary claims about vampire lore **MUST** be stated accurately, and folklore,
   adaptation, or popular mythology **MUST NOT** be presented as unquestioned historical fact.
6. Terms not listed in §6 **MUST NOT** be described as official NNS 0.1 terminology.

## 5. Context validity

NNS **MUST NOT** be read as claiming that every naming form is valid as an identifier in every
language.

For example, `children-of-the-night` is not a valid JavaScript variable name, because JavaScript
interprets the hyphen as the subtraction operator. `impaler-case` is nevertheless valid and common
in CSS class names, HTML attribute values, URL path segments, file names, and JSON keys.

Documents applying NNS **SHOULD** demonstrate each convention in contexts where it is genuinely
valid. See [`examples.md`](examples.md).

## 6. The conventions

Throughout this section, the running example phrase is *children of the night*.

---

### 6.1 `impaler-case`

**Canonical NNS name:** `impaler-case`
**Conventional equivalent:** kebab-case (also: dash-case, hyphen-case, lisp-case)
**Status:** Official — NNS 0.1

**Definition**

> A lowercase naming convention in which words are separated by ASCII hyphens (`-`).

**Capitalization rules**

- Every character **MUST** be lowercase.
- Uppercase characters **MUST NOT** appear in canonical `impaler-case`.

**Separator rules**

- Component words **MUST** be separated by a single ASCII hyphen-minus (`U+002D`).
- A name **MUST NOT** begin or end with a hyphen.
- Consecutive hyphens **SHOULD NOT** appear.
- Non-ASCII dashes such as en dash (`–`) or em dash (`—`) **MUST NOT** be used as separators.

**Valid examples**

```text
children-of-the-night
vlad-the-impaler
castle-dracula
rise-from-the-grave
room-237
```

**Noncanonical examples**

```text
Children-Of-The-Night     (uppercase characters)
children_of_the_night     (this is snake_case)
children--of--the--night  (consecutive separators)
-children-of-the-night    (leading separator)
children–of–the–night     (en dashes, not ASCII hyphens)
```

**Intended contexts**

CSS class names, HTML attribute values, URL path segments, file names, CLI flags, JSON and YAML
keys, Git branch names, package names.

**Rationale**

The hyphen sits between words at the vertical midpoint of the line, running through each pair of
words in turn. The visual metaphor is that the hyphens impale the words and hold them together in a
single row.

**Etymology**

The term references Vlad III of Wallachia, commonly known as Vlad the Impaler. Bram Stoker later
used the name Dracula for his fictional vampire Count Dracula, although the exact relationship
between the historical Vlad and Stoker's literary character remains debated.

`impaler-case` is the flagship term of NNS.

---

### 6.2 `snake_case`

**Canonical NNS name:** `snake_case`
**Conventional equivalent:** snake_case
**Status:** Official — NNS 0.1

NNS recognizes `snake_case` and **MUST NOT** rename it. Snakes already fit naturally within vampire,
gothic, and occult imagery, and the conventional term is already both descriptive and evocative.

> Some naming conventions were already nocturnal enough.

Implementations and documents **MUST NOT** introduce a replacement term such as `vein_case`.

**Definition**

> A lowercase naming convention in which words are separated by underscores (`_`).

**Capitalization rules**

- Every character **MUST** be lowercase. (An uppercase variant exists and is named `COFFIN_CASE`;
  see §6.5.)

**Separator rules**

- Component words **MUST** be separated by a single underscore (`U+005F`).
- Leading and trailing underscores carry language-specific meaning (for example, privacy conventions
  in Python) and **SHOULD NOT** be treated as part of NNS canonical form.

**Valid examples**

```text
children_of_the_night
castle_dracula
blood_moon_rising
```

**Noncanonical examples**

```text
Children_Of_The_Night     (uppercase characters)
CHILDREN_OF_THE_NIGHT     (this is COFFIN_CASE)
children__of__the__night  (consecutive separators)
```

**Intended contexts**

Identifiers in Python, Ruby, Rust, C, SQL column names, shell variables, and many configuration
formats.

**Rationale**

The underscore lies along the baseline, low and horizontal — a form already associated with things
that move close to the ground.

**Etymology**

Retained from existing practice. NNS claims no origin for this term.

---

### 6.3 `batWingCase`

**Canonical NNS name:** `batWingCase`
**Conventional equivalent:** camelCase (also: lower camel case, dromedary case)
**Status:** Official — NNS 0.1

The spelling `batWingCase` **MUST** be used exactly.

**Definition**

> A naming convention beginning with a lowercase word in which subsequent words begin with uppercase
> letters and no separators are used.

**Capitalization rules**

- The first character **MUST** be lowercase.
- Each subsequent component word **MUST** begin with an uppercase character.
- Remaining characters **SHOULD** be lowercase. Acronym handling is language-specific and NNS takes
  no position on it.

**Separator rules**

- Separator characters **MUST NOT** be used. Capitalization alone marks word boundaries.

**Valid examples**

```text
childrenOfTheNight
castleDracula
riseFromTheGrave
```

**Noncanonical examples**

```text
ChildrenOfTheNight    (this is CountCase)
children_Of_The_Night (separators present)
childrenofthenight    (this is ancientcase)
```

**Intended contexts**

Identifiers in JavaScript, TypeScript, Java, C#, Swift, Kotlin, and Go (unexported names); JSON keys
in JavaScript-facing APIs.

**Rationale**

The identifier sits low, and the internal capital letters rise abruptly out of it and fall again —
the profile of raised bat wings above a low body.

**Etymology**

From the bat, one of the most persistent forms attributed to vampires in folklore and, notably, in
Stoker's *Dracula*.

---

### 6.4 `CountCase`

**Canonical NNS name:** `CountCase`
**Conventional equivalent:** PascalCase (also: upper camel case)
**Status:** Official — NNS 0.1

The spelling `CountCase` **MUST** be used exactly.

**Definition**

> A naming convention in which every component word begins with an uppercase letter and no
> separators are used.

**Capitalization rules**

- Every component word, **including the first**, **MUST** begin with an uppercase character.
- The leading uppercase character is the sole structural distinction between `CountCase` and
  `batWingCase`.

**Separator rules**

- Separator characters **MUST NOT** be used.

**Valid examples**

```text
ChildrenOfTheNight
CastleDracula
NightWatchService
```

**Noncanonical examples**

```text
childrenOfTheNight   (this is batWingCase)
Children_Of_The_Night (separators present)
CHILDRENOFTHENIGHT   (this is ELDERCASE)
```

**Intended contexts**

Class names, type names, interfaces, enums, components, constructors, and namespaces across most
object-oriented and typed languages.

**Rationale**

The convention leads with an uppercase character in the way an aristocratic name leads with a title.
Every word is elevated; nothing is left in lowercase.

**Etymology**

From aristocratic vampire titles, most famously Count Dracula.

---

### 6.5 `COFFIN_CASE`

**Canonical NNS name:** `COFFIN_CASE`
**Conventional equivalent:** SCREAMING_SNAKE_CASE (also: CONSTANT_CASE, UPPER_SNAKE_CASE)
**Status:** Official — NNS 0.1

The spelling `COFFIN_CASE` **MUST** be used exactly.

**Definition**

> An uppercase naming convention in which words are separated by underscores.

**Capitalization rules**

- Every alphabetic character **MUST** be uppercase.

**Separator rules**

- Component words **MUST** be separated by a single underscore (`U+005F`).

**Valid examples**

```text
CHILDREN_OF_THE_NIGHT
MAX_COFFIN_CAPACITY
SUNRISE_TIMEOUT_MS
```

**Noncanonical examples**

```text
children_of_the_night   (this is snake_case)
Children_Of_The_Night   (mixed capitalization)
CHILDRENOFTHENIGHT      (this is ELDERCASE)
```

**Intended contexts**

Constants, compile-time values, environment variables, feature flags, and configuration keys.

**Rationale**

Uniform uppercase gives every character the same height, producing a rectangular block, and the
underscores close the gaps along the baseline. The result is heavy, sealed, and immovable — the
shape of something not meant to be opened. By convention the values it names are not meant to be
changed either.

**Etymology**

From the coffin, the resting place attributed to vampires in folklore and in most literary and
cinematic depictions.

---

### 6.6 `blood.case`

**Canonical NNS name:** `blood.case`
**Conventional equivalent:** dot.case
**Status:** Official — NNS 0.1

The spelling `blood.case` **MUST** be used exactly.

**Definition**

> A lowercase naming convention in which words are separated by periods (`.`).

**Capitalization rules**

- Every character **SHOULD** be lowercase. Uppercase variants exist in practice (for example, Java
  package-qualified class names) but are outside canonical `blood.case`.

**Separator rules**

- Component words **MUST** be separated by a single full stop (`U+002E`).
- A name **MUST NOT** begin or end with a period.

**Valid examples**

```text
children.of.the.night
castle.dracula.tower
app.night.watch
```

**Noncanonical examples**

```text
children..of..the..night  (consecutive separators)
.children.of.the.night    (leading separator)
Children.Of.The.Night     (uppercase characters)
```

**Intended contexts**

Namespaces, package names, configuration keys, translation keys, log categories, event names, and
dotted property paths.

**Rationale**

Each period is a small, round mark left on the line between words — individual drops of blood
separating them.

**Etymology**

From blood, the substance central to nearly every account of vampirism.

---

### 6.7 `bite:case`

**Canonical NNS name:** `bite:case`
**Conventional equivalent:** colon-separated naming
**Status:** Official — NNS 0.1

The spelling `bite:case` **MUST** be used exactly.

Colon-separated naming is **not** universally considered a formal "case" convention, and this
document **MUST NOT** claim otherwise. NNS nevertheless defines a term for the structure, because it
appears widely enough in namespaces, scopes, and qualified keys to deserve a name.

**Definition**

> A naming convention in which components are separated by colons (`:`).

**Capitalization rules**

- Capitalization is **NOT** constrained by this convention; individual components **MAY** use any
  internal convention appropriate to their context.

**Separator rules**

- Components **MUST** be separated by a single colon (`U+003A`).
- Double colons (`::`) are a distinct scope-resolution operator in several languages and **SHOULD
  NOT** be treated as canonical `bite:case`.

**Valid examples**

```text
children:of:the:night
cache:session:active
xml:lang
repo:read
```

**Noncanonical examples**

```text
children::of::the::night  (scope resolution, not bite:case)
children;of;the;night     (wrong separator)
:children:of:the:night    (leading separator)
```

**Intended contexts**

XML and SVG namespace prefixes, OAuth and API permission scopes, Redis key namespaces, CSS
pseudo-classes, YAML mappings, and qualified cache keys.

**Rationale**

The colon is two small marks, vertically paired and closely spaced — the shape left by a pair of
fangs.

**Etymology**

From the vampire bite, the act by which vampirism is transmitted in most folklore and fiction.

---

### 6.8 `stake/case`

**Canonical NNS name:** `stake/case`
**Conventional equivalent:** slash-separated naming (also: path case)
**Status:** Official — NNS 0.1

The spelling `stake/case` **MUST** be used exactly. The term `moon/case` **MUST NOT** be used; it is
not an NNS term.

**Definition**

> A naming pattern in which components are separated by forward slashes (`/`).

**Capitalization rules**

- Capitalization is **NOT** constrained by this convention. Components **SHOULD** be lowercase in
  URL paths, where case sensitivity varies by server.

**Separator rules**

- Components **MUST** be separated by a single forward slash (`U+002F`).
- A leading slash **MAY** be present where it carries meaning, such as an absolute path or a
  root-relative URL.
- Backslashes (`\`) **MUST NOT** be used as the canonical separator.

**Valid examples**

```text
children/of/the/night
stories/transylvania/castle-dracula
api/v1/children-of-the-night
archives/vlad/1462
```

**Noncanonical examples**

```text
children\of\the\night   (backslash separators)
children//of//the//night (consecutive separators)
```

**Intended contexts**

URL paths, file system paths, HTTP routes, repository paths, object storage keys, and hierarchical
namespaces generally.

`stake/case` composes naturally with other conventions: individual path components are very often
themselves `impaler-case`.

**Rationale**

The forward slash is a single upright stroke leaning between two components, driven cleanly through
the line that separates them.

**Etymology**

From the wooden stake, the implement most consistently associated with the destruction of vampires
in European folklore and later fiction.

---

### 6.9 `ancientcase`

**Canonical NNS name:** `ancientcase`
**Conventional equivalent:** flatcase / lowercase
**Status:** Official — NNS 0.1

The spelling `ancientcase` **MUST** be used exactly.

**Definition**

> A naming convention using lowercase characters with no explicit word separator.

**Capitalization rules**

- Every character **MUST** be lowercase.

**Separator rules**

- Separator characters **MUST NOT** be used. Word boundaries are not marked at all.

**Valid examples**

```text
childrenofthenight
castledracula
nightwatch
```

**Noncanonical examples**

```text
childrenOfTheNight   (this is batWingCase)
children_of_the_night (separators present)
CHILDRENOFTHENIGHT   (this is ELDERCASE)
```

**Intended contexts**

HTML tag and attribute names, Go package names, some Linux command names, domain name labels, and
short compound identifiers where the word count is small.

**Usage note:** readability degrades quickly as the number of component words grows.
`ancientcase` **SHOULD NOT** be used for long names.

**Rationale**

Nothing separates the words and nothing is elevated. The form is stripped of every later
convenience — the oldest and plainest shape a name can take.

**Etymology**

From the idea of the ancient: a primordial form that predates ornament.

---

### 6.10 `ELDERCASE`

**Canonical NNS name:** `ELDERCASE`
**Conventional equivalent:** uppercase flatcase
**Status:** Official — NNS 0.1

The spelling `ELDERCASE` **MUST** be used exactly.

**Definition**

> A naming convention using uppercase characters with no explicit word separator.

**Capitalization rules**

- Every alphabetic character **MUST** be uppercase.

**Separator rules**

- Separator characters **MUST NOT** be used.

**Valid examples**

```text
CHILDRENOFTHENIGHT
NIGHTWATCH
SQL
HTTP
```

**Noncanonical examples**

```text
CHILDREN_OF_THE_NIGHT  (this is COFFIN_CASE)
ChildrenOfTheNight     (this is CountCase)
childrenofthenight     (this is ancientcase)
```

**Intended contexts**

Acronyms, protocol names, short single-token constants, SQL keywords, and legacy systems with
uppercase-only identifiers.

**Usage note:** like `ancientcase`, `ELDERCASE` **SHOULD NOT** be used for names with many component
words.

**Rationale**

Every character is at full height and nothing interrupts the block. The form dominates the line by
size alone.

**Etymology**

From the Elder vampire — the oldest of the line, and in most fiction the most powerful.

---

## 7. Versioning

NNS releases carry thematic names. The current release is:

**NNS 0.1 — First Blood**

The following release names are reserved:

- NNS 0.2 — The Turning
- NNS 0.5 — Nightfall
- NNS 1.0 — The Awakening

A document **MUST NOT** describe the current release as anything later than 0.1.

## 8. Extension

New terms **MAY** be proposed for future releases. A proposal **MUST** follow the process in
[`CONTRIBUTING.md`](CONTRIBUTING.md) and **MUST** demonstrate a meaningful relationship between the
metaphor and the syntax it describes.

> Being spooky is not sufficient.

## 9. Conformance

A document conforms to NNS 0.1 if it:

1. uses only the canonical spellings defined in §6;
2. does not present NNS as altering language syntax (§1);
3. demonstrates conventions in contexts where they are valid (§5); and
4. states historical and literary claims accurately (§4.5).

## 10. License

This specification and the terminology it defines are intended to be freely referenced, discussed,
implemented, and extended. Repository contents are licensed under the [MIT License](LICENSE).
