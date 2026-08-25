# Contributing to the Nocturne Naming Standard

**NNS 0.1 — First Blood**

Contributions are welcome: corrections, clarifications, better examples, website improvements, and
proposals for new terminology.

---

## The governing principle

> **Being spooky is not sufficient.**

A proposed term must have a meaningful relationship to the syntax it describes. `graveyard_case` is
not a term simply because graveyards are gothic. `blood.case` is a term because a period is a small
round mark on the line, and that is what a drop of blood looks like.

Ask of every proposal: *if you removed the vampire theme, would the metaphor still explain the shape
of the syntax?* If the answer is no, the proposal is decoration rather than terminology.

---

## Proposing a new term

Open an issue or pull request. Every naming proposal **must** include all eight of the following:

1. **Proposed NNS term** — the exact canonical spelling, including capitalization and separators.
2. **Existing conventional term or syntax** — what this already gets called, if anything.
3. **Canonical example** — preferably using the phrase *children of the night*, for comparability
   with the existing terms.
4. **Vampire-lore connection** — the folklore, literary, historical, or gothic reference behind the
   name.
5. **Explanation of why the metaphor fits the syntax** — the visual or conceptual relationship
   between the metaphor and the actual characters. This is the part that decides the proposal.
6. **Potential ambiguity** — ways the term could be misread, confused with another NNS term, or
   applied inconsistently.
7. **Existing terminology conflicts** — collisions with established terms in programming languages,
   standards bodies, tooling, or other communities.
8. **Historical or literary references where relevant** — with accurate attribution.

### Proposal template

```markdown
## Proposed term
`example-case`

## Conventional equivalent
(existing name, or "none — this structure is currently unnamed")

## Canonical example
children-of-the-night

## Vampire-lore connection

## Why the metaphor fits the syntax

## Potential ambiguity

## Existing terminology conflicts

## Historical or literary references
```

---

## Standards we hold proposals to

**Accuracy.** Be playful, but keep historical claims accurate. Folklore, film adaptation, and
popular mythology must not be presented as unquestioned historical fact. Where the record is
disputed — as with the relationship between Vlad III of Wallachia and Stoker's Count Dracula — say
that it is disputed.

**Precision.** Each term needs a definition usable by someone who does not care about the joke. If
the definition cannot be written without a wink, the term is not ready.

**Coherence.** NNS uses one vocabulary: vampire folklore, gothic imagery, vampire literature, and
historical figures associated with vampire mythology. General horror, slashers, zombies, cosmic
horror, and Halloween iconography are out of scope.

**Restraint.** NNS renames conventions that exist. It does not invent syntax, and it does not rename
a convention that is already well named — which is exactly why `snake_case` was kept.

**Context honesty.** Examples must be valid in the context shown. Do not present
`children-of-the-night` as a JavaScript variable name; it isn't one.

---

## Non-terminology contributions

Also welcome:

- corrections to definitions, examples, or historical claims;
- additional context-aware examples for [`examples.md`](examples.md);
- accessibility, contrast, semantics, and metadata improvements to the website;
- typo and link fixes.

### Website constraints

The site is deliberately dependency-light so it can be mirrored to any static host without changes.
Please keep it that way:

- plain HTML, CSS, and minimal vanilla JavaScript;
- **no** React, Vue, Node, npm, Jekyll, bundlers, or preprocessors;
- **relative** asset paths only — the site is served from a project path
  (`/noturne-naming-standard/`), not a domain root;
- no build step.

### Visual direction

Gothic, elegant, technical, dark, restrained, modern. Near-black backgrounds, deep crimson accents,
ivory text, serif headings, monospace for code.

Avoid cartoon bats, goofy Halloween imagery, dripping-blood effects, novelty fonts, and excessive
animation. The target aesthetic is *an ancient vampire society that also runs a standards
organization*. The site must stay credible enough to cite in technical documentation.

---

## Versioning

The current release is **NNS 0.1 — First Blood** and it does not advance. Accepted proposals are
queued for a future release:

- NNS 0.2 — The Turning
- NNS 0.5 — Nightfall
- NNS 1.0 — The Awakening

Please do not open pull requests that change the current version number.

---

## License

By contributing you agree that your contributions are licensed under the [MIT License](LICENSE), and
that the terminology and specification remain freely referenceable, discussable, and implementable
by anyone.
