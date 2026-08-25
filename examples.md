# Examples

**The Nocturne Naming Standard — NNS 0.1 — First Blood**

Every example below is shown in a context where the convention is **actually valid**.

NNS does not claim that every naming form works as an identifier in every language. Most notably,
`children-of-the-night` is **not** a valid JavaScript variable name, because JavaScript interprets
the hyphen as the subtraction operator — it reads that name as `children - of - the - night`. That
does not make `impaler-case` invalid; it makes JavaScript variables the wrong place to demonstrate
it.

---

## `impaler-case` — kebab-case

Valid in file names, URL paths, CSS, HTML attributes, JSON keys, CLI flags, and Git branches.

**File names and paths**

```text
children-of-the-night.html
/images/castle-on-the-hill.jpg
docs/rise-from-the-grave.md
```

**URLs**

```text
https://example.com/children-of-the-night
https://example.com/archives/vlad-the-impaler
```

**CSS**

```css
.children-of-the-night {
    display: block;
}

.castle-dracula--east-wing {
    border-color: var(--crimson-deep);
}
```

**HTML**

```html
<div class="children-of-the-night">
<article data-crypt-state="sealed">
<night-watch-panel></night-watch-panel>
```

**JSON**

```json
{
  "children-of-the-night": true
}
```

**Command-line flags**

```bash
nightwatch --children-of-the-night --dry-run
```

**Git branches**

```text
feature/children-of-the-night
fix/castle-dracula-drafts
```

---

## `snake_case` — snake_case

Valid as an identifier in Python, Ruby, Rust, C, shell, and SQL.

**Python**

```python
children_of_the_night = ["vlad", "lucy", "mina"]

def rise_from_the_grave(hour_of_night):
    return hour_of_night >= 22
```

**Rust**

```rust
let children_of_the_night = vec!["vlad", "lucy", "mina"];

fn rise_from_the_grave(hour_of_night: u8) -> bool {
    hour_of_night >= 22
}
```

**SQL**

```sql
SELECT castle_name, founded_year
FROM children_of_the_night
WHERE founded_year < 1462;
```

**Shell**

```bash
children_of_the_night="vlad lucy mina"
echo "$children_of_the_night"
```

---

## `batWingCase` — camelCase

Valid as an identifier in JavaScript, TypeScript, Java, C#, Swift, and Kotlin.

**JavaScript**

```javascript
const childrenOfTheNight = ["vlad", "lucy", "mina"];

function riseFromTheGrave(hourOfNight) {
    return hourOfNight >= 22;
}
```

**TypeScript**

```typescript
interface NightWatch {
    childrenOfTheNight: string[];
    lastSunset: Date;
}
```

**Java**

```java
List<String> childrenOfTheNight = List.of("vlad", "lucy", "mina");

boolean riseFromTheGrave(int hourOfNight) {
    return hourOfNight >= 22;
}
```

---

## `CountCase` — PascalCase

Valid for class, type, interface, enum, and component names.

**TypeScript**

```typescript
class CastleDracula {
    private readonly nightWatch: NightWatchService;
}

type ChildrenOfTheNight = string[];
```

**C#**

```csharp
public sealed class NightWatchService
{
    public IReadOnlyList<string> ChildrenOfTheNight { get; init; }
}
```

**Go (exported names)**

```go
type CastleDracula struct {
    NightWatch []string
}
```

---

## `COFFIN_CASE` — SCREAMING_SNAKE_CASE

Valid for constants, environment variables, and feature flags.

**JavaScript**

```javascript
const MAX_COFFIN_CAPACITY = 1;
const SUNRISE_TIMEOUT_MS = 30_000;
```

**Environment variables**

```bash
export CHILDREN_OF_THE_NIGHT=true
export CASTLE_DRACULA_API_URL="https://example.com/api/v1"
```

**C**

```c
#define MAX_COFFIN_CAPACITY 1
```

---

## `blood.case` — dot.case

Valid for namespaces, configuration keys, translation keys, log categories, and event names.

**Java packages**

```java
package com.example.children.of.the.night;
```

**Configuration keys**

```properties
children.of.the.night.enabled=true
castle.dracula.tower.height=42
```

**Translation keys**

```json
{
  "castle.dracula.welcome": "Enter freely and of your own will.",
  "night.watch.warning": "The sun rises in one hour."
}
```

**Log categories**

```text
app.night.watch
app.night.watch.sunrise
```

---

## `bite:case` — colon-separated

Valid in XML/SVG namespace prefixes, permission scopes, Redis keys, and CSS pseudo-classes.

**XML namespaces**

```xml
<node xml:lang="en" xlink:href="#castle-dracula" />
```

**OAuth and API scopes**

```text
repo:read
repo:write
archives:vlad:read
```

**Redis key namespaces**

```text
cache:session:active
children:of:the:night
```

**CSS pseudo-classes**

```css
.children-of-the-night:hover {
    color: var(--crimson);
}
```

**YAML**

```yaml
children:
  of:
    the:
      night: true
```

---

## `stake/case` — slash-separated

Valid in URL paths, file system paths, HTTP routes, and hierarchical namespaces. Note how often the
individual components are themselves `impaler-case` — the two conventions compose.

**Paths and routes**

```text
stories/transylvania/castle-dracula
api/v1/children-of-the-night
archives/vlad/1462
```

**HTTP route definitions**

```text
GET  /api/v1/children-of-the-night
POST /api/v1/children-of-the-night/:id/rise
```

**File system**

```text
/var/log/night-watch/sunrise.log
docs/standards/impaler-case.md
```

**Object storage keys**

```text
archives/1462/vlad/portrait.jpg
```

---

## `ancientcase` — flatcase / lowercase

Valid for HTML tag and attribute names, Go package names, command names, and domain labels. Best
kept short: readability falls away quickly as words accumulate.

**HTML**

```html
<blockquote cite="https://example.com/dracula">
```

**Go packages**

```go
package nightwatch
```

**Command names**

```bash
nightwatch --status
```

**Domain labels**

```text
childrenofthenight.example.com
```

---

## `ELDERCASE` — uppercase flatcase

Valid for acronyms, protocol names, SQL keywords, and short single-token constants.

**Acronyms and protocols**

```text
HTTP
SQL
NNS
```

**SQL keywords**

```sql
SELECT name FROM crypts WHERE sealed = TRUE ORDER BY interred DESC;
```

**Single-token constants**

```c
#define NIGHTWATCH 1
```

---

## Side-by-side

The same phrase in all ten conventions:

```text
children-of-the-night      impaler-case
children_of_the_night      snake_case
childrenOfTheNight         batWingCase
ChildrenOfTheNight         CountCase
CHILDREN_OF_THE_NIGHT      COFFIN_CASE
children.of.the.night      blood.case
children:of:the:night      bite:case
children/of/the/night      stake/case
childrenofthenight         ancientcase
CHILDRENOFTHENIGHT         ELDERCASE
```
